/* tslint:disable */
/* eslint-disable */
/**
/* This file was automatically generated from pydantic models by running pydantic2ts.
/* Do not modify it by hand - just update the pydantic models and then re-run the script
*/

/**
 * Fields for the Cover block.
 */
export interface CoverBlockFields {
  display_name: string;
  variant: Variant;
  top_header?: string;
  main_header: string;
  breadcrumb_parent?: string;
  breadcrumb_current?: string;
  context?: string;
  description?: string;
  media_url?: string;
  media_alt_text?: string;
  image_decorative?: boolean;
  image_position?: ImagePosition;
  align?: Align | null;
  background?: Background;
  subheader?: string;
  top_header_color?: string;
  main_header_color?: string;
  subheader_color?: string;
  description_color?: string;
}

export const enum Variant {
  course = "course",
  section = "section",
  separator = "separator",
  course_conclusion = "course_conclusion",
  section_summary = "section_summary",
  section_test = "section_test",
  lesson_intro = "lesson_intro",
  lesson_summary = "lesson_summary",
  lesson_quiz = "lesson_quiz",
  lesson_unit = "lesson_unit",
  career_readiness = "career_readiness"
}
export const enum ImagePosition {
  left = "left",
  right = "right"
}
export const enum Align {
  left = "left",
  center = "center"
}
export const enum Background {
  image = "image",
  color = "color"
}
