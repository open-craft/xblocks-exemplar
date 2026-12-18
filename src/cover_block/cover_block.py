"""
Main Cover Block code module. Provides the XBlock for import by the studio.
"""

import logging
from typing import Any

from django.conf import settings
from pydantic import ValidationError
from web_fragments.fragment import Fragment
from xblock.core import XBlock
from xblock.exceptions import JsonHandlerError
from xblock.fields import Boolean, Scope, String
from xblock.utils.resources import ResourceLoader

from exemplar_common.utils import loc_to_dot_sep, strip_html_for_search
from exemplar_common.xblock_config import XBlockView, get_xblock_config
from .types import (
    Background,
    CoverBlockFields,
    ImagePosition,
    Variant,
    WorkbenchScenario,
)

logger = logging.getLogger(__name__)
resource_loader = ResourceLoader(__name__)

MATERIAL_ICONS_URL = "https://fonts.googleapis.com/icon?family=Material+Icons+Outlined"
STUDIO_FONTS_URL = (
    "https://fonts.googleapis.com/css2?family=Lato:wght@400;700"
    "&family=Sora:wght@400;700&display=swap"
)
UNSET_SENTINEL_VALUE = "__UNSET__"

SEPARATOR_FIELDS = (
    "subheader",
    "top_header_color",
    "main_header_color",
    "subheader_color",
    "description_color",
)

ERROR_FIELDS = {"image_required": "media_url", "alt_required": "media_alt_text"}


def default_media_url() -> str:
    """
    Get the default media URL if set in the Django settings. Otherwise, use
    picsum photo.
    """
    return getattr(
        settings,
        "COVERBLOCK_DEFAULT_MEDIA_URL",
        "https://picsum.photos/2000/2000",
    )


def logo_url() -> str:
    """Get the logo for course introductions, if the Django settings set one."""
    return getattr(settings, "COVERBLOCK_LOGO_URL", "")


def media_with_fallback(target: str) -> str:
    """
    Used for handling the default value in the media URL field, since the default
    is a function.
    """
    if target == UNSET_SENTINEL_VALUE:
        return default_media_url()
    return target


def field_errors(error: ValidationError) -> dict[str, str]:
    errors: dict[str, str] = {}
    for err in error.errors():
        path = ERROR_FIELDS.get(err["type"]) or loc_to_dot_sep(err["loc"])
        errors.setdefault(path, err["msg"])
    return errors


class CoverBlock(XBlock):
    """Provides an aesthetically pleasing cover block for the top of a section."""

    has_author_view = True

    display_name = String(
        display_name="Display Name",
        default="Cover",
        scope=Scope.settings,
        help="Name of the component in the studio",
    )
    variant = String(
        display_name="Variant",
        default=Variant.SECTION_INTRO.value,
        scope=Scope.content,
        help="The page the cover opens, which sets its layout.",
    )
    top_header = String(
        display_name="Top header",
        default="Section N",
        scope=Scope.content,
        help="Text above the title, such as the section number.",
    )
    main_header = String(
        display_name="Main header",
        default="My Course Section",
        scope=Scope.content,
        help="The cover's title.",
    )
    breadcrumb_parent = String(
        display_name="Breadcrumb parent",
        default="",
        scope=Scope.content,
        help="Where the page sits, eg. 'Section 1'.",
    )
    breadcrumb_current = String(
        display_name="Breadcrumb current",
        default="",
        scope=Scope.content,
        help="The page itself, eg. 'Lesson 1.1'.",
    )
    context = String(
        display_name="Context",
        default="",
        scope=Scope.content,
        help="The course or lesson a review or test cover belongs to.",
    )
    description = String(
        display_name="Description",
        default="Lorem ipsum dolor sit amet, consectetur adipiscing elit. "
        "Etiam elementum massa a ligula aliquam suscipit. Maecenas bibendum "
        "ultrices fermentum. Nam justo orci, dapibus vitae ex commodo, "
        "efficitur commodo diam.",
        scope=Scope.content,
        help="A descriptive paragraph for this section's content.",
    )
    media_url = String(
        display_name="Cover image URL",
        default=UNSET_SENTINEL_VALUE,
        scope=Scope.content,
        help="Cover image URL for the block.",
    )
    media_alt_text = String(
        display_name="Cover image alt text",
        default="",
        scope=Scope.content,
        help=(
            "Alt text for the cover image. Include if the image is not merely "
            "decorative to meet accessibility standards."
        ),
    )
    image_decorative = Boolean(
        display_name="Decorative image",
        default=None,
        scope=Scope.content,
        help="Whether the image adds nothing a screen reader user would miss.",
    )
    image_position = String(
        display_name="Image position",
        default=ImagePosition.RIGHT.value,
        scope=Scope.content,
        help="Section introductions only: the image's side on wide screens.",
    )
    align = String(
        display_name="Text alignment",
        default=None,
        scope=Scope.content,
        help="Variants that allow it: left or centered text.",
    )
    background = String(
        display_name="Background",
        default=Background.IMAGE.value,
        scope=Scope.content,
        help="Course introductions only: a photo or a solid color.",
    )

    subheader = String(default="A section about sectional things.", scope=Scope.content)
    top_header_color = String(default="", scope=Scope.content)
    main_header_color = String(default="", scope=Scope.content)
    subheader_color = String(default="", scope=Scope.content)
    description_color = String(default="", scope=Scope.content)

    @property
    def dev_mode(self) -> bool:
        """
        Return a boolean indicating whether we're in the workbench. Needed for some
        CSS to look right when developing the block.
        """
        return "Workbench" in self.runtime.__class__.__name__

    def field_data(self) -> dict[str, Any]:
        """Return values of all the fields."""
        is_separator = self.variant == Variant.SEPARATOR
        description = self.description
        if self.fields["subheader"].is_set_on(self) and not is_separator:
            description = f"{self.subheader}\n\n{description}".strip()
        separator_fields = {
            field: getattr(self, field) if is_separator else ""
            for field in SEPARATOR_FIELDS
        }
        decorative = self.image_decorative
        if decorative is None:
            decorative = not self.media_alt_text
        return {
            "display_name": self.display_name,
            "variant": self.variant,
            "top_header": self.top_header,
            "main_header": self.main_header or self.display_name,
            "breadcrumb_parent": self.breadcrumb_parent,
            "breadcrumb_current": self.breadcrumb_current,
            "context": self.context,
            "description": description,
            "media_url": media_with_fallback(self.media_url),
            "media_alt_text": self.media_alt_text,
            "image_decorative": decorative,
            "image_position": self.image_position,
            "align": self.align,
            "background": self.background,
            **separator_fields,
        }

    def _add_studio_fonts(self, frag: Fragment) -> None:
        frag.add_resource_url(STUDIO_FONTS_URL, "text/css", "head")
        frag.add_css(resource_loader.load_unicode("static/css/studio-fonts.css"))

    def _render(self, *, is_studio: bool) -> Fragment:
        frag = Fragment(resource_loader.load_unicode("static/html/cover_block.html"))
        frag.add_resource_url(MATERIAL_ICONS_URL, "text/css", "head")
        if self.dev_mode:
            frag.add_css(resource_loader.load_unicode("static/css/workbench.css"))
        if is_studio:
            frag.add_css(resource_loader.load_unicode("static/css/studio.css"))
            self._add_studio_fonts(frag)
        frag.add_javascript(resource_loader.load_unicode("static/js/src/student.js"))
        frag.initialize_js(
            "CoverBlock",
            {
                "url": self.runtime.local_resource_url(
                    self, "public/coverBlockStudent.js"
                ),
                "data": self.field_data(),
                "logo_url": logo_url(),
                "config": get_xblock_config(
                    self.context_key,
                    XBlockView.STUDIO if is_studio else XBlockView.STUDENT,
                ),
            },
        )
        return frag

    def student_view(self, context=None) -> Fragment:
        """
        The primary view of the CoverBlock, shown to students
        when viewing courses.
        """
        return self._render(is_studio=False)

    def author_view(self, context=None) -> Fragment:
        return self._render(is_studio=True)

    def studio_view(self, context=None) -> Fragment:
        """
        The authoring view for this block.
        """
        html = resource_loader.load_unicode("static/html/cover_edit.html")
        frag = Fragment(html)
        frag.add_resource_url(MATERIAL_ICONS_URL, "text/css", "head")
        frag.add_javascript(resource_loader.load_unicode("static/js/src/studio.js"))
        frag.add_css(resource_loader.load_unicode("static/css/studio.css"))
        frag.add_css(resource_loader.load_unicode("static/css/editor.css"))
        self._add_studio_fonts(frag)
        frag.initialize_js(
            "CoverEditor",
            {
                "url": self.runtime.local_resource_url(
                    self, "public/coverBlockStudio.js"
                ),
                "logo_url": logo_url(),
                "data": {
                    **self.field_data(),
                    "isConfigured": self.fields["variant"].is_set_on(self),
                },
                "config": get_xblock_config(self.context_key, XBlockView.STUDIO),
            },
        )
        return frag

    @XBlock.json_handler
    def studio_save(self, data, suffix=""):
        """Save configuration data from the studio editor."""
        try:
            model_data = CoverBlockFields.model_validate(data)
        except ValidationError as e:
            logger.exception("Invalid data received from studio.")
            raise JsonHandlerError(400, field_errors(e))
        for field, value in model_data.model_dump(mode="json").items():
            setattr(self, field, value)
        if model_data.variant != Variant.SEPARATOR:
            for field in SEPARATOR_FIELDS:
                delattr(self, field)
        return {"result": "success"}

    def index_dictionary(self) -> dict:
        """
        Return dictionary prepared with block content and type for indexing.
        """
        xblock_body = super().index_dictionary()
        # field_data() puts a subheader in the description unless it is shown.
        data = self.field_data()
        cover_block_content = strip_html_for_search(
            " ".join([data["main_header"], data["subheader"], data["description"]])
        )
        index_body = {
            "display_name": self.display_name,
            "cover_block_content": cover_block_content,
        }
        if "content" in xblock_body:
            xblock_body["content"].update(index_body)
        else:
            xblock_body["content"] = index_body
        xblock_body["content_type"] = "Cover"
        return xblock_body

    # Alias needed for client's "Data Bricks" indexer project.
    student_view_data = index_dictionary

    @staticmethod
    def workbench_scenarios() -> list[WorkbenchScenario]:
        """A canned scenario for display in the workbench."""
        from .workbench import scenarios

        return scenarios()
