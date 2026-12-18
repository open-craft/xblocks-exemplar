import { describe, expect, it } from 'vitest';
import { render } from '@opencraft/xblock-react-utils/testing';
import {
  Align,
  Background,
  ImagePosition,
  Variant,
  type CoverBlockFields,
} from '../apiTypes.ts';
import { Cover } from './Cover.tsx';

const IMAGE = {
  media_url: 'https://example.com/heart.png',
  media_alt_text: 'A heart',
};

const makeCover = (
  variant: Variant,
  overrides: Partial<CoverBlockFields> = {},
): CoverBlockFields => ({
  display_name: 'Cover',
  variant,
  main_header: 'The title',
  top_header: 'The top header',
  breadcrumb_parent: 'Section 1',
  breadcrumb_current: 'Lesson 1.1',
  context: 'The context',
  description: 'The description',
  ...IMAGE,
  ...overrides,
});

const renderCover = (cover: CoverBlockFields) => {
  const screen = render(<Cover cover={cover} />);
  const root = screen.container.querySelector<HTMLElement>('.cover')!;
  return { ...screen, root };
};

const shownText = (root: HTMLElement) =>
  [
    ...root.querySelectorAll(
      '.cover-breadcrumb-part, .cover-top-header, .cover-context, .cover-description',
    ),
  ].map((element) => element.textContent);

describe('Cover learner view', () => {
  it('has the title as its only heading', () => {
    const { getAllByRole } = renderCover(makeCover(Variant.lesson_intro));
    expect(getAllByRole('heading')).toEqual([
      expect.objectContaining({ tagName: 'H2', textContent: 'The title' }),
    ]);
  });

  it.each<[Variant, string[]]>([
    [Variant.course, ['The top header']],
    [Variant.section_summary, ['The context', 'The description']],
    [Variant.lesson_unit, ['Section 1', 'Lesson 1.1', 'The description']],
  ])('%s shows only its own text', (variant, expected) => {
    expect(shownText(renderCover(makeCover(variant)).root)).toEqual(expected);
  });

  it('hides the page type icon from screen readers', () => {
    const { root } = renderCover(makeCover(Variant.section_test));
    expect(root.querySelector('.cover-icon')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('shows the configured logo on the course introduction', () => {
    const { getByRole } = render(
      <Cover
        cover={makeCover(Variant.course)}
        logoUrl="https://example.com/logo.svg"
      />,
    );
    expect(getByRole('presentation')).toHaveAttribute(
      'src',
      'https://example.com/logo.svg',
    );
  });

  it('switches the course introduction between photo and color', () => {
    expect(renderCover(makeCover(Variant.course)).root).toHaveClass(
      'cover--bg-image',
    );
    expect(
      renderCover(
        makeCover(Variant.course, {
          background: Background.color,
          media_url: '',
        }),
      ).root,
    ).toHaveClass('cover--bg-color', 'cover--no-image');
  });

  it('uses the variant design where it offers no choice', () => {
    const { root } = renderCover(
      makeCover(Variant.section_test, {
        align: Align.center,
        background: Background.color,
        image_position: ImagePosition.left,
      }),
    );
    expect(root).toHaveClass('cover--align-left');
    expect(root).not.toHaveClass('cover--align-center');
    expect(root).not.toHaveClass('cover--image-left');
  });

  it.each<[Partial<CoverBlockFields>, string[]]>([
    [{ align: Align.center }, ['cover--align-center']],
    [{ image_position: ImagePosition.left }, ['cover--image-left']],
  ])(
    'section introductions take the author choice %o',
    (overrides, classes) => {
      expect(
        renderCover(makeCover(Variant.section, overrides)).root,
      ).toHaveClass(...classes);
    },
  );

  it('describes informative images', () => {
    const { getByRole } = renderCover(makeCover(Variant.lesson_intro));
    expect(getByRole('img', { name: 'A heart' })).toBeInTheDocument();
  });

  it('gives decorative images an empty alt', () => {
    const { root } = renderCover(
      makeCover(Variant.lesson_intro, { image_decorative: true }),
    );
    expect(root.querySelector('.cover-media img')).toHaveAttribute('alt', '');
  });

  it('shows each paragraph of the description', () => {
    const { root } = renderCover(
      makeCover(Variant.career_readiness, {
        description: 'From the subheader.\n\nThe description.',
      }),
    );
    expect(shownText(root)).toEqual([
      'From the subheader.',
      'The description.',
    ]);
  });
});
