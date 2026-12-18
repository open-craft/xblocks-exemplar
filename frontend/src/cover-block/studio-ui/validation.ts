import type { CoverBlockFields } from '../apiTypes.ts';
import { imageIsRequired } from '../variants.ts';

export type FieldErrors = Record<string, string>;

export const MESSAGES = {
  title: 'Add a title.',
  imageRequired: 'This page type needs an image.',
  imageUrl: 'Use an http(s) URL or a course file.',
  alt: 'Describe the image, or mark it as decorative if it adds nothing.',
};

const SHOWN_FIELDS = new Set([
  'main_header',
  'top_header',
  'context',
  'description',
  'media_url',
  'media_alt_text',
]);

const isImageUrl = (url: string) =>
  (url.startsWith('/') && !url.startsWith('//')) ||
  /^https?:\/\/[^/]/i.test(url);

export const validateCover = (cover: CoverBlockFields): FieldErrors => {
  const errors: FieldErrors = {};
  const url = cover.media_url?.trim() ?? '';
  if (!cover.main_header.trim()) {
    errors.main_header = MESSAGES.title;
  }
  if (!url) {
    if (imageIsRequired(cover)) {
      errors.media_url = MESSAGES.imageRequired;
    }
  } else if (!isImageUrl(url)) {
    errors.media_url = MESSAGES.imageUrl;
  } else if (!cover.image_decorative && !cover.media_alt_text?.trim()) {
    errors.media_alt_text = MESSAGES.alt;
  }
  return errors;
};

export const parseServerErrors = (response: unknown): FieldErrors => {
  const error = (response as { responseJSON?: { error?: unknown } } | null)
    ?.responseJSON?.error;
  if (error && typeof error === 'object') {
    const errors = { ...(error as FieldErrors) };
    const unshown = Object.keys(errors).filter((key) => !SHOWN_FIELDS.has(key));
    if (unshown.length) {
      errors.form = unshown.map((key) => `${key}: ${errors[key]}`).join(' ');
    }
    return errors;
  }
  return {
    form: typeof error === 'string' ? error : 'The cover could not be saved.',
  };
};
