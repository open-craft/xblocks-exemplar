"""
Type definitions for MyPy.
"""

from dataclasses import dataclass
from enum import StrEnum
from urllib.parse import urlsplit

from typing import Annotated

from pydantic import (
    AfterValidator,
    BaseModel,
    ConfigDict,
    Field,
    field_validator,
    model_validator,
)
from pydantic_core import PydanticCustomError

from exemplar_common.utils import is_color

WorkbenchScenario = tuple[str, str]

ALLOWED_URL_SCHEMES = {"http", "https"}
SHORT_TEXT = 255
LONG_TEXT = 2000

Color = Annotated[str, AfterValidator(is_color)]


class Variant(StrEnum):
    COURSE_INTRO = "course"
    SECTION_INTRO = "section"
    SEPARATOR = "separator"
    COURSE_CONCLUSION = "course_conclusion"
    SECTION_SUMMARY = "section_summary"
    SECTION_TEST = "section_test"
    LESSON_INTRO = "lesson_intro"
    LESSON_SUMMARY = "lesson_summary"
    LESSON_QUIZ = "lesson_quiz"
    LESSON_UNIT = "lesson_unit"
    CAREER_READINESS = "career_readiness"


class TextField(StrEnum):
    TOP_HEADER = "top_header"
    SUBHEADER = "subheader"
    BREADCRUMB = "breadcrumb"
    CONTEXT = "context"
    DESCRIPTION = "description"


class ImagePosition(StrEnum):
    LEFT = "left"
    RIGHT = "right"


class Align(StrEnum):
    LEFT = "left"
    CENTER = "center"


class Background(StrEnum):
    IMAGE = "image"
    COLOR = "color"


@dataclass(frozen=True)
class VariantRule:
    text: frozenset[TextField]
    align: Align = Align.LEFT
    image_required: bool = True
    can_align: bool = False
    can_change_background: bool = False
    can_move_image: bool = False
    has_colors: bool = False


VARIANT_RULES: dict[Variant, VariantRule] = {
    Variant.COURSE_INTRO: VariantRule(
        text=frozenset({TextField.TOP_HEADER}), can_change_background=True
    ),
    Variant.SECTION_INTRO: VariantRule(
        text=frozenset({TextField.TOP_HEADER, TextField.DESCRIPTION}),
        can_align=True,
        can_move_image=True,
    ),
    Variant.SEPARATOR: VariantRule(
        text=frozenset(
            {TextField.TOP_HEADER, TextField.SUBHEADER, TextField.DESCRIPTION}
        ),
        align=Align.CENTER,
        has_colors=True,
    ),
    Variant.COURSE_CONCLUSION: VariantRule(
        text=frozenset({TextField.TOP_HEADER}), align=Align.CENTER
    ),
    Variant.SECTION_SUMMARY: VariantRule(
        text=frozenset({TextField.CONTEXT, TextField.DESCRIPTION})
    ),
    Variant.SECTION_TEST: VariantRule(
        text=frozenset({TextField.CONTEXT, TextField.DESCRIPTION})
    ),
    Variant.LESSON_INTRO: VariantRule(
        text=frozenset({TextField.BREADCRUMB, TextField.DESCRIPTION})
    ),
    Variant.LESSON_SUMMARY: VariantRule(
        text=frozenset({TextField.CONTEXT, TextField.DESCRIPTION})
    ),
    Variant.LESSON_QUIZ: VariantRule(
        text=frozenset({TextField.CONTEXT, TextField.DESCRIPTION})
    ),
    Variant.LESSON_UNIT: VariantRule(
        text=frozenset({TextField.BREADCRUMB, TextField.DESCRIPTION}),
        align=Align.CENTER,
        image_required=False,
        can_align=True,
    ),
    Variant.CAREER_READINESS: VariantRule(text=frozenset({TextField.DESCRIPTION})),
}


def image_is_required(variant: Variant, background: Background) -> bool:
    if VARIANT_RULES[variant].can_change_background:
        return background == Background.IMAGE
    return VARIANT_RULES[variant].image_required


def is_image_url(value: str) -> bool:
    parts = urlsplit(value)
    is_site_path = value.startswith("/") and not value.startswith("//")
    is_web_url = parts.scheme.lower() in ALLOWED_URL_SCHEMES and bool(parts.netloc)
    return is_site_path or is_web_url


class CoverBlockFields(BaseModel):
    """
    Fields for the Cover block.
    """

    model_config = ConfigDict(extra="forbid")

    display_name: str = Field(max_length=SHORT_TEXT)
    variant: Variant
    top_header: str = Field(default="", max_length=SHORT_TEXT)
    main_header: str = Field(min_length=1, max_length=SHORT_TEXT)
    breadcrumb_parent: str = Field(default="", max_length=SHORT_TEXT)
    breadcrumb_current: str = Field(default="", max_length=SHORT_TEXT)
    context: str = Field(default="", max_length=SHORT_TEXT)
    description: str = Field(default="", max_length=LONG_TEXT)
    media_url: str = Field(default="", max_length=LONG_TEXT)
    media_alt_text: str = Field(default="", max_length=SHORT_TEXT)
    image_decorative: bool = False
    image_position: ImagePosition = ImagePosition.RIGHT
    align: Align | None = None
    background: Background = Background.IMAGE
    subheader: str = Field(default="", max_length=LONG_TEXT)
    top_header_color: Color = ""
    main_header_color: Color = ""
    subheader_color: Color = ""
    description_color: Color = ""

    @field_validator(
        "display_name",
        "top_header",
        "main_header",
        "breadcrumb_parent",
        "breadcrumb_current",
        "context",
        "description",
        "subheader",
        "media_url",
        "media_alt_text",
        mode="before",
    )
    @classmethod
    def strip_text(cls, value: object) -> object:
        return value.strip() if isinstance(value, str) else value

    @field_validator("media_url")
    @classmethod
    def validate_media_url(cls, value: str) -> str:
        if value and not is_image_url(value):
            raise PydanticCustomError(
                "image_url", "Use an http(s) URL or a course file."
            )
        return value

    @model_validator(mode="after")
    def apply_variant_rules(self) -> "CoverBlockFields":
        rule = VARIANT_RULES[self.variant]
        if not rule.can_align or self.align is None:
            self.align = rule.align
        if not rule.can_change_background:
            self.background = Background.IMAGE
        if not rule.can_move_image:
            self.image_position = ImagePosition.RIGHT
        if not rule.has_colors:
            self.subheader = ""
            self.top_header_color = ""
            self.main_header_color = ""
            self.subheader_color = ""
            self.description_color = ""
        if self.image_decorative:
            self.media_alt_text = ""
        if image_is_required(self.variant, self.background) and not self.media_url:
            raise PydanticCustomError(
                "image_required", "This page type needs an image."
            )
        if self.media_url and not self.image_decorative and not self.media_alt_text:
            raise PydanticCustomError(
                "alt_required",
                "Describe the image, or mark it as decorative if it adds nothing.",
            )
        return self
