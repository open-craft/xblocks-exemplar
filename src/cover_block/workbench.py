from typing import Any

from exemplar_common.utils import generate_attrs

from .types import CoverBlockFields, Variant, WorkbenchScenario


def _photo(seed: str, alt: str) -> dict[str, str]:
    return {
        "media_url": f"https://picsum.photos/seed/{seed}/1600/1200",
        "media_alt_text": alt,
    }


HEART = _photo("heart", "A painted heart among leaves")
CROWD = _photo("crowd", "An illustrated crowd of people")
COURSE = _photo("course", "A glowing web of neurons")
UNIT = {
    "breadcrumb_parent": "Section 1",
    "breadcrumb_current": "Lesson 1.1",
    "main_header": "Cardiovascular Systems",
    "description": "The systems that keep the body in balance.",
}

SAMPLES: list[tuple[str, dict[str, Any]]] = [
    (
        "Course introduction: photo",
        {
            "variant": Variant.COURSE_INTRO,
            "top_header": "Welcome to",
            "main_header": "Introduction to Social Psychology",
            **COURSE,
        },
    ),
    (
        "Course introduction: color background",
        {
            "variant": Variant.COURSE_INTRO,
            "background": "color",
            "top_header": "Welcome to",
            "main_header": "Business Writing for Clarity and Manager Approval",
            "media_url": "",
        },
    ),
    (
        "Course conclusion",
        {
            "variant": Variant.COURSE_CONCLUSION,
            "top_header": "You've finished",
            "main_header": "Introduction to Social Psychology",
            **COURSE,
        },
    ),
    (
        "Section introduction",
        {
            "variant": Variant.SECTION_INTRO,
            "top_header": "Section 1",
            "main_header": "Cardiovascular and Lymphatic Systems",
            "description": "Examine how normal cardiac and vascular functions are"
            " disrupted by disease.",
            **HEART,
        },
    ),
    (
        "Section introduction: image on the left, centered",
        {
            "variant": Variant.SECTION_INTRO,
            "image_position": "left",
            "align": "center",
            "top_header": "Section 1",
            "main_header": "Cardiovascular and Lymphatic Systems",
            "description": "How the heart and lymph keep fluids moving.",
            **HEART,
        },
    ),
    (
        "Section summary",
        {
            "variant": Variant.SECTION_SUMMARY,
            "main_header": "Section 1 Summary",
            "context": "Fundamentals of Social Psychology",
            "description": "How these lessons fit together",
            **HEART,
        },
    ),
    (
        "Section test",
        {
            "variant": Variant.SECTION_TEST,
            "main_header": "Section 1 Test",
            "context": "Fundamentals of Social Psychology",
            "description": "Test what you've learned so far",
            **HEART,
        },
    ),
    (
        "Lesson introduction",
        {
            "variant": Variant.LESSON_INTRO,
            "breadcrumb_parent": "Section 1",
            "breadcrumb_current": "Lesson 1",
            "main_header": "What Is Social Cognition?",
            "description": "Why can two people experience the same situation but"
            " interpret it in completely different ways?",
            **CROWD,
        },
    ),
    (
        "Lesson summary",
        {
            "variant": Variant.LESSON_SUMMARY,
            "main_header": "Lesson Summary",
            "context": "What Is Social Cognition?",
            "description": "Revisit what this lesson covered",
            **CROWD,
        },
    ),
    (
        "Lesson quiz",
        {
            "variant": Variant.LESSON_QUIZ,
            "main_header": "Lesson 1 Quiz",
            "context": "What Is Social Cognition?",
            "description": "A quick check before you continue",
            **CROWD,
        },
    ),
    (
        "Lesson unit: with image",
        {
            "variant": Variant.LESSON_UNIT,
            **UNIT,
            **_photo("pulse", "A glowing model of a heart"),
        },
    ),
    (
        "Lesson unit: no image, left",
        {"variant": Variant.LESSON_UNIT, "align": "left", **UNIT, "media_url": ""},
    ),
    (
        "Career readiness",
        {
            "variant": Variant.CAREER_READINESS,
            "main_header": "Career Readiness",
            "description": "Show Employers You Have the Skills",
            **_photo("neuron", "A neuron with glowing connections"),
        },
    ),
    (
        "Separator",
        {
            "variant": Variant.SEPARATOR,
            "top_header": "When a quiet symptom demands attention",
            "top_header_color": "#ffffff",
            "main_header": "Acute vascular concern",
            "main_header_color": "#ffffff",
            "subheader": "Recognizing the early signs",
            "subheader_color": "#ffffff",
            "description": "",
            **_photo("mountain", "Mountains above a lake"),
        },
    ),
]

LEGACY = {
    "variant": "section",
    "top_header": "Section 3",
    "top_header_color": "#ffffff",
    "main_header": "Neural Function",
    "subheader": "How neurons communicate.",
    "description": "Every thought depends on precise neural signaling.",
    "image_position": "left",
    "media_url": "https://picsum.photos/id/124/2200/2200",
    "media_alt_text": "",
}


def scenarios() -> list[WorkbenchScenario]:
    samples = [
        (f"Cover: {name}", f"<cover {generate_attrs(_xml_values(fields))} />")
        for name, fields in SAMPLES
    ]
    legacy = f"<cover {generate_attrs(LEGACY)} />"
    return [*samples, ("Cover: saved by the earlier editor", legacy)]


def _xml_values(fields: dict[str, Any]) -> dict[str, Any]:
    data = CoverBlockFields.model_validate({"display_name": "Cover", **fields})
    return data.model_dump(mode="json", include=set(fields) | {"align"})
