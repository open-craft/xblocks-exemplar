import {
  Align,
  Background,
  ImagePosition,
  Variant,
  type CoverBlockFields,
} from './apiTypes.ts';

export type Layout = 'hero' | 'split' | 'contained' | 'stacked';
export type Surface = 'dark' | 'light';
export type TextField =
  | 'top_header'
  | 'subheader'
  | 'breadcrumb'
  | 'context'
  | 'description';
export type Level = 'Course' | 'Section' | 'Lesson' | 'Other';

export type VariantSpec = {
  label: string;
  level: Level;
  definition: string;
  layout: Layout;
  surface: Surface;
  short?: boolean;
  imageSide?: ImagePosition;
  canMoveImage?: boolean;
  icon?: string;
  logo?: boolean;
  colors?: boolean;
  text: TextField[];
  align: Align;
  canAlign?: boolean;
  canChangeBackground?: boolean;
  imageRequired: boolean;
  labels: Partial<Record<TextField | 'main_header', string>>;
  samples: Partial<
    Record<TextField | 'main_header' | 'breadcrumb_current', string>
  >;
  defaultTopHeader?: string;
};

export const VARIANTS: Record<Variant, VariantSpec> = {
  [Variant.course]: {
    label: 'Course introduction',
    level: 'Course',
    definition:
      'A full-screen cover that opens the course, with larger typography to introduce it with impact.',
    layout: 'hero',
    surface: 'dark',
    logo: true,
    text: ['top_header'],
    align: Align.left,
    canChangeBackground: true,
    imageRequired: true,
    labels: { top_header: 'Lead-in', main_header: 'Course name' },
    defaultTopHeader: 'Welcome to',
    samples: {
      top_header: 'Welcome to',
      main_header: 'Introduction to Social Psychology',
    },
  },
  [Variant.course_conclusion]: {
    label: 'Course conclusion',
    level: 'Course',
    definition:
      "Closes the course and marks the learner's achievement. Reuse the course introduction image so the ending connects back to the beginning.",
    layout: 'split',
    surface: 'light',
    imageSide: ImagePosition.left,
    icon: 'cake',
    text: ['top_header'],
    align: Align.center,
    imageRequired: true,
    labels: { top_header: 'Lead-in', main_header: 'Course name' },
    defaultTopHeader: 'You’ve finished',
    samples: {
      top_header: 'You’ve finished',
      main_header: 'Introduction to Social Psychology',
    },
  },
  [Variant.section]: {
    label: 'Section introduction',
    level: 'Section',
    definition:
      'Opens each section. The section number places the learner in the course, and a short description previews what it covers.',
    layout: 'split',
    surface: 'dark',
    imageSide: ImagePosition.right,
    canMoveImage: true,
    text: ['top_header', 'description'],
    align: Align.left,
    canAlign: true,
    imageRequired: true,
    labels: {
      top_header: 'Section number',
      main_header: 'Section name',
      description: 'Description',
    },
    samples: {
      top_header: 'Section 1',
      main_header: 'Cardiovascular and Lymphatic Systems',
      description:
        'Examine how normal cardiac and vascular functions are disrupted by disease.',
    },
  },
  [Variant.section_summary]: {
    label: 'Section summary',
    level: 'Section',
    definition:
      'A shorter cover that closes a section and opens a moment of review.',
    layout: 'split',
    surface: 'light',
    short: true,
    imageSide: ImagePosition.right,
    icon: 'short_text',
    text: ['context', 'description'],
    align: Align.left,
    imageRequired: true,
    labels: {
      main_header: 'Headline',
      context: 'Course name',
      description: 'Subtitle',
    },
    samples: {
      main_header: 'Section 1 Summary',
      context: 'Fundamentals of Social Psychology',
      description: 'How these lessons fit together',
    },
  },
  [Variant.section_test]: {
    label: 'Section test',
    level: 'Section',
    definition:
      'A shorter cover that opens the section test, so learners can tell they are moving from review to assessment.',
    layout: 'split',
    surface: 'light',
    short: true,
    imageSide: ImagePosition.right,
    icon: 'quiz',
    text: ['context', 'description'],
    align: Align.left,
    imageRequired: true,
    labels: {
      main_header: 'Headline',
      context: 'Course name',
      description: 'Subtitle',
    },
    samples: {
      main_header: 'Section 1 Test',
      context: 'Fundamentals of Social Psychology',
      description: "Test what you've learned so far",
    },
  },
  [Variant.lesson_intro]: {
    label: 'Lesson introduction',
    level: 'Lesson',
    definition:
      'Opens each lesson, with the image in a contained card so it feels smaller in scale than a section cover.',
    layout: 'contained',
    surface: 'dark',
    text: ['breadcrumb', 'description'],
    align: Align.left,
    imageRequired: true,
    labels: {
      breadcrumb: 'Location',
      main_header: 'Lesson name',
      description: 'Description',
    },
    samples: {
      breadcrumb: 'Section 1',
      breadcrumb_current: 'Lesson 1',
      main_header: 'What Is Social Cognition?',
      description:
        'Why can two people experience the same situation but interpret it in completely different ways?',
    },
  },
  [Variant.lesson_summary]: {
    label: 'Lesson summary',
    level: 'Lesson',
    definition:
      'A shorter, lighter cover that closes the lesson and opens a moment of review.',
    layout: 'contained',
    surface: 'light',
    short: true,
    icon: 'short_text',
    text: ['context', 'description'],
    align: Align.left,
    imageRequired: true,
    labels: {
      main_header: 'Headline',
      context: 'Lesson name',
      description: 'Subtitle',
    },
    samples: {
      main_header: 'Lesson Summary',
      context: 'What Is Social Cognition?',
      description: 'Revisit what this lesson covered',
    },
  },
  [Variant.lesson_quiz]: {
    label: 'Lesson quiz',
    level: 'Lesson',
    definition:
      'A shorter cover that opens the lesson quiz, moving learners from review to a quick check.',
    layout: 'contained',
    surface: 'light',
    short: true,
    icon: 'quiz',
    text: ['context', 'description'],
    align: Align.left,
    imageRequired: true,
    labels: {
      main_header: 'Headline',
      context: 'Lesson name',
      description: 'Subtitle',
    },
    samples: {
      main_header: 'Lesson 1 Quiz',
      context: 'What Is Social Cognition?',
      description: 'A quick check before you continue',
    },
  },
  [Variant.lesson_unit]: {
    label: 'Lesson unit',
    level: 'Lesson',
    definition:
      'Opens each unit of content within a lesson. The image is optional, so the cover can stay light; when used it sits below the text.',
    layout: 'stacked',
    surface: 'light',
    text: ['breadcrumb', 'description'],
    align: Align.center,
    canAlign: true,
    imageRequired: false,
    labels: {
      breadcrumb: 'Location',
      main_header: 'Unit name',
      description: 'Subtitle',
    },
    samples: {
      breadcrumb: 'Section 1',
      breadcrumb_current: 'Lesson 1.1',
      main_header: 'Cardiovascular Systems',
      description: 'The systems that keep the body in balance.',
    },
  },
  [Variant.career_readiness]: {
    label: 'Career readiness',
    level: 'Other',
    definition: 'A shorter cover that opens the career readiness page.',
    layout: 'split',
    surface: 'light',
    short: true,
    imageSide: ImagePosition.right,
    icon: 'trending_up',
    text: ['description'],
    align: Align.left,
    imageRequired: true,
    labels: { main_header: 'Headline', description: 'Subtitle' },
    samples: {
      main_header: 'Career Readiness',
      description: 'Show Employers You Have the Skills',
    },
  },
  [Variant.separator]: {
    label: 'Separator',
    level: 'Other',
    definition:
      'A full-width image with a centered headline, to mark a change of topic within a page.',
    layout: 'hero',
    surface: 'dark',
    colors: true,
    text: ['top_header', 'subheader', 'description'],
    align: Align.center,
    imageRequired: true,
    labels: {
      top_header: 'Top header',
      main_header: 'Main header',
      subheader: 'Subheader',
      description: 'Description',
    },
    samples: {
      top_header: 'When a quiet symptom demands attention',
      main_header: 'Acute vascular concern',
      subheader: 'Recognizing the early signs',
    },
  },
};

export const VARIANT_ORDER: Variant[] = [
  Variant.course,
  Variant.course_conclusion,
  Variant.section,
  Variant.section_summary,
  Variant.section_test,
  Variant.lesson_intro,
  Variant.lesson_summary,
  Variant.lesson_quiz,
  Variant.lesson_unit,
  Variant.career_readiness,
  Variant.separator,
];

export const coverBackground = (cover: CoverBlockFields): Background =>
  VARIANTS[cover.variant].canChangeBackground
    ? (cover.background ?? Background.image)
    : Background.image;

export const imageIsRequired = (cover: CoverBlockFields) =>
  VARIANTS[cover.variant].canChangeBackground
    ? coverBackground(cover) === Background.image
    : VARIANTS[cover.variant].imageRequired;

export const coverAlign = (cover: CoverBlockFields): Align => {
  const spec = VARIANTS[cover.variant];
  return spec.canAlign && cover.align ? cover.align : spec.align;
};

export const coverImageSide = (cover: CoverBlockFields) => {
  const spec = VARIANTS[cover.variant];
  return spec.canMoveImage && cover.image_position
    ? cover.image_position
    : spec.imageSide;
};

const DEFAULT_TOP_HEADERS = new Set(
  Object.values(VARIANTS).flatMap((spec) =>
    spec.defaultTopHeader ? [spec.defaultTopHeader] : [],
  ),
);

export const topHeaderFor = (variant: Variant, current = ''): string =>
  current.trim() && !DEFAULT_TOP_HEADERS.has(current.trim())
    ? current
    : (VARIANTS[variant].defaultTopHeader ?? '');

export const paragraphs = (text = ''): string[] =>
  text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
