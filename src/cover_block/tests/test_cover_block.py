import json
from io import BytesIO

import pytest
from django.test import override_settings
from webob import Request
from xblock.field_data import DictFieldData
from xblock.fields import ScopeIds
from xblock.test.toy_runtime import ToyRuntime

from cover_block import CoverBlock
from cover_block.cover_block import SEPARATOR_FIELDS
from cover_block.workbench import LEGACY


def make_block(**fields: str) -> CoverBlock:
    """Build a block with specific fields set."""
    scope_ids = ScopeIds("1", "2", "3", "4")
    return CoverBlock(
        ToyRuntime(), scope_ids=scope_ids, field_data=DictFieldData(data=fields)
    )


def make_post_request(
    data,
) -> Request:
    """Make a webob JSON Request"""
    request = Request.blank("/")
    request.method = "POST"
    data = json.dumps(data).encode("utf-8") if data is not None else b""
    request.body = data
    return request


def get_student_content(block: CoverBlock) -> str:
    """Get the contents of a student render for a block."""
    frag = block.student_view()
    as_dict = frag.to_dict()
    return as_dict["content"]


def test_contents_output():
    """
    Test that the render cycle works.
    """
    block = make_block()
    content = get_student_content(block)
    assert content


def test_save_block_invalid():
    """
    Test that we reject invalid updates.
    """
    block = make_block()
    result = block.handle(
        "studio_save",
        make_post_request(
            {
                "beep": "boop",
            }
        ),
    )
    assert result.status_code == 400
    assert "error" in json.loads(result.body)


def test_save_block_valid():
    """
    Test that we can update the block's fields.
    """
    block = make_block()
    revised = block.field_data()
    revised["display_name"] = "Beep"
    result = block.handle("studio_save", make_post_request(revised))
    assert result.status_code == 200
    assert block.display_name == "Beep"


def test_save_image_position():
    """
    Test that we can save image_position field.
    """
    block = make_block()
    revised = block.field_data()
    revised["image_position"] = "left"
    result = block.handle("studio_save", make_post_request(revised))
    assert result.status_code == 200
    assert block.image_position == "left"


@override_settings(COVERBLOCK_DEFAULT_MEDIA_URL="https://openedx.org/logo.png")
def test_override_default_image():
    """
    Test that the Django setting to override images works.
    """
    block = make_block()
    assert "openedx.org/logo.png" in block.field_data()["media_url"]


@override_settings(COVERBLOCK_LOGO_URL="https://example.com/logo.svg")
def test_logo_setting_reaches_the_cover():
    frag = make_block().student_view()
    assert frag.json_init_args["logo_url"] == "https://example.com/logo.svg"


def test_index_dictionary():
    """The block's learner-visible text is indexed as plain text."""
    block = make_block(
        main_header="<b>Neural</b> Function",
        subheader="How neurons communicate",
        description="A descriptive <i>paragraph.</i>",
    )

    result = block.index_dictionary()

    assert result["content_type"] == "Cover"
    assert result["content"]["display_name"] == "Cover"
    assert result["content"]["cover_block_content"] == (
        "Neural Function How neurons communicate A descriptive paragraph."
    )


PHOTO = {"media_url": "https://example.com/heart.png", "media_alt_text": "A heart"}
ALT_REQUIRED = "Describe the image, or mark it as decorative if it adds nothing."


def save(block: CoverBlock, **fields):
    data = {"display_name": "Cover", "main_header": "A title", **fields}
    request = Request.blank("/", method="POST", body=json.dumps(data).encode())
    return block.studio_save(request)


def errors(response) -> dict[str, str]:
    assert response.status_code == 400
    return json.loads(response.body)["error"]


def test_studio_view_tells_the_editor_whether_the_cover_was_saved():
    block = make_block()
    assert block.studio_view().json_init_args["data"]["isConfigured"] is False
    save(block, variant="lesson_unit")
    assert block.studio_view().json_init_args["data"]["isConfigured"] is True


def test_options_a_variant_lacks_are_reset_to_its_design():
    block = make_block()
    response = save(
        block,
        variant="course_conclusion",
        align="left",
        background="color",
        image_position="left",
        **PHOTO,
    )
    assert response.status_code == 200
    assert (block.align, block.background, block.image_position) == (
        "center",
        "image",
        "right",
    )


NEEDS_IMAGE = {"error": {"media_url": "This page type needs an image."}}
SAVED = {"result": "success"}


@pytest.mark.parametrize(
    "variant, background, expected",
    [
        ("course", "image", NEEDS_IMAGE),
        ("course", "color", SAVED),
        ("lesson_unit", "image", SAVED),
    ],
)
def test_only_color_courses_and_lesson_units_may_have_no_image(
    variant, background, expected
):
    response = save(make_block(), variant=variant, background=background)
    assert json.loads(response.body) == expected


def test_an_image_needs_alt_text():
    response = save(make_block(), variant="lesson_unit", media_url=PHOTO["media_url"])
    assert errors(response) == {"media_alt_text": ALT_REQUIRED}


def test_a_decorative_image_drops_its_alt_text():
    block = make_block()
    response = save(
        block,
        variant="lesson_unit",
        media_url=PHOTO["media_url"],
        media_alt_text="dropped",
        image_decorative=True,
    )
    assert response.status_code == 200
    assert block.media_alt_text == ""


@pytest.mark.parametrize(
    "url, status",
    [
        ("/asset-v1:Org+Course+Run+type@asset+block@a.png", 200),
        ("javascript:alert(1)", 400),
        ("//evil.example/a.png", 400),
        ("data:image/png;base64,AAAA", 400),
    ],
)
def test_image_urls_are_web_or_course_files(url, status):
    response = save(
        make_block(), variant="lesson_unit", media_url=url, media_alt_text="a"
    )
    assert response.status_code == status


def test_studio_save_reports_bad_fields_by_name_and_changes_nothing():
    block = make_block()
    response = save(
        block,
        variant="lesson_unit",
        main_header="   ",
        top_header="x" * 256,
    )
    assert set(errors(response)) == {"main_header", "top_header"}
    assert block.main_header == "My Course Section"


def test_a_cover_saved_by_the_earlier_editor_shows_without_being_saved():
    block = make_block(**LEGACY)
    data = block.field_data()
    assert data["description"] == (
        "How neurons communicate.\n\nEvery thought depends on precise neural signaling."
    )
    assert data["image_decorative"] is True
    assert data["image_position"] == "left"
    assert block.subheader == LEGACY["subheader"]


def test_saving_an_earlier_cover_clears_the_fields_it_no_longer_uses():
    block = make_block(**LEGACY)
    assert save(block, **block.field_data()).status_code == 200
    assert block.description.startswith("How neurons communicate.\n\n")
    assert [f for f in SEPARATOR_FIELDS if block.fields[f].is_set_on(block)] == []


def test_an_earlier_cover_survives_a_course_export_and_import():
    runtime = ToyRuntime()
    attrs = " ".join(f'{name}="{value}"' for name, value in LEGACY.items())
    block = runtime.get_block(runtime.parse_xml_string(f"<cover {attrs} />"))
    assert block.top_header_color == "#ffffff"
    output = BytesIO()
    runtime.export_to_xml(block, output)
    reloaded = runtime.get_block(runtime.parse_xml_string(output.getvalue()))
    assert reloaded.field_data()["description"].startswith("How neurons communicate.")
