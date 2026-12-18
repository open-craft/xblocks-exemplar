import { useState, type ReactNode } from 'react';
import { Alert, Button, Form, Stepper } from '@openedx/paragon';

import StudioHeader from '@/shared/components/StudioHeader';
import { URLFilePickerWrapper } from '@/shared/components/URLFilePickerWrapper';
import type { XBlockConfig } from '../../types.ts';
import {
  Align,
  Background,
  ImagePosition,
  Variant,
  type CoverBlockFields,
} from '../apiTypes.ts';
import {
  coverAlign,
  coverBackground,
  coverImageSide,
  imageIsRequired,
  topHeaderFor,
  VARIANTS,
  type TextField,
} from '../variants.ts';
import { CoverPreview } from './CoverPreview.tsx';
import { EditorSteps } from './EditorSteps.tsx';
import { VariantPicker } from './VariantPicker.tsx';
import {
  parseServerErrors,
  validateCover,
  type FieldErrors,
} from './validation.ts';

export type EditorData = CoverBlockFields & { isConfigured?: boolean };

type Step = 'variant' | 'content';
type TextKey =
  | 'main_header'
  | 'top_header'
  | 'subheader'
  | 'context'
  | 'description';
type ColorKey =
  | 'top_header_color'
  | 'main_header_color'
  | 'subheader_color'
  | 'description_color';
type ChangeEvent = React.ChangeEvent<HTMLInputElement>;

type AppProps = {
  initialData: EditorData;
  logoUrl?: string;
  onSave: (data: CoverBlockFields) => Promise<unknown>;
  onCancel: () => void;
};

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  help?: ReactNode;
  children: ReactNode;
};

const Field = ({ id, label, error, help, children }: FieldProps) => (
  <Form.Group controlId={id} isInvalid={!!error} className="cover-editor-field">
    <Form.Label>{label}</Form.Label>
    {children}
    {help && !error && <Form.Text muted>{help}</Form.Text>}
    {error && (
      <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
    )}
  </Form.Group>
);

export const App = ({ initialData, logoUrl, onSave, onCancel }: AppProps) => {
  const { isConfigured, ...initial } = initialData;
  const hasKnownVariant = !!VARIANTS[initial.variant];
  const saved: CoverBlockFields = hasKnownVariant
    ? initial
    : { ...initial, variant: Variant.lesson_unit };
  const opensOnContent = !!isConfigured && hasKnownVariant;
  const [data, setData] = useState<CoverBlockFields>(() =>
    opensOnContent
      ? saved
      : { ...saved, top_header: topHeaderFor(saved.variant, saved.top_header) },
  );
  const [step, setStepState] = useState<Step>(
    opensOnContent ? 'content' : 'variant',
  );
  const [reachedContent, setReachedContent] = useState(opensOnContent);
  const setStep = (next: Step) => {
    if (next === 'content') setReachedContent(true);
    setStepState(next);
  };
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);
  const spec = VARIANTS[data.variant];
  const shows = (field: TextField) => spec.text.includes(field);
  const background = coverBackground(data);
  const imageRequired = imageIsRequired(data);
  const isIllustration =
    spec.canChangeBackground && background === Background.color;
  const hasErrors = Object.keys(errors).length > 0;
  const contentTitle = `${spec.label} content`;

  const update = (changes: Partial<CoverBlockFields>) =>
    setData((current) => ({ ...current, ...changes }));

  const selectVariant = (variant: Variant) => {
    if (variant === data.variant) return;
    update({
      variant,
      align: null,
      top_header: topHeaderFor(variant, data.top_header),
    });
    setErrors({});
  };

  const save = async () => {
    const clientErrors = validateCover(data);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length) return;
    setSaving(true);
    try {
      await onSave(data);
    } catch (response) {
      setErrors(parseServerErrors(response));
    } finally {
      setSaving(false);
    }
  };

  const textInput = (field: TextKey, multiline = false) => {
    const label = spec.labels[field] ?? field;
    const input = (
      <Field
        id={`cover-${field}`}
        label={label}
        error={errors[field]}
        help={
          multiline && !spec.colors
            ? 'Leave a blank line between paragraphs.'
            : undefined
        }
      >
        <Form.Control
          as={multiline ? 'textarea' : 'input'}
          rows={multiline ? 3 : undefined}
          value={data[field] ?? ''}
          placeholder={spec.samples[field]}
          onChange={(event: ChangeEvent) =>
            update({ [field]: event.target.value })
          }
        />
      </Field>
    );
    if (!spec.colors || field === 'context') return input;
    const colorField = `${field}_color` as ColorKey;
    return (
      <div className="cover-editor-color-row">
        {input}
        <Field
          id={`cover-${colorField}`}
          label="Color"
          error={errors[colorField]}
        >
          <Form.Control
            type="color"
            value={data[colorField] || '#000000'}
            aria-label={`${label} color`}
            onChange={(event: ChangeEvent) =>
              update({ [colorField]: event.target.value })
            }
          />
        </Field>
      </div>
    );
  };

  return (
    <div className="react-studio-block cover-block-editor editor-with-buttons bg-light-200">
      <StudioHeader
        title={data.display_name}
        onTitleChange={(display_name) => update({ display_name })}
        tabs={[]}
      />
      <Stepper activeKey={step}>
        <EditorSteps
          steps={[
            { key: 'variant', title: 'Page type' },
            { key: 'content', title: contentTitle, hasError: hasErrors },
          ]}
          active={step}
          completedBefore={reachedContent ? 1 : 0}
          onSelect={setStep}
        />
        <div className="cover-editor-body">
          {errors.form && <Alert variant="danger">{errors.form}</Alert>}

          <Stepper.Step eventKey="variant" title="Page type">
            <VariantPicker value={data.variant} onChange={selectVariant} />
          </Stepper.Step>

          <Stepper.Step
            eventKey="content"
            title={contentTitle}
            hasError={hasErrors}
          >
            <p className="cover-editor-chosen">
              Page type: <strong>{spec.label}</strong>
              <Button
                variant="link"
                size="sm"
                onClick={() => setStep('variant')}
              >
                Change
              </Button>
            </p>
            <div className="cover-editor-content">
              <div className="cover-editor-form">
                <section
                  className="cover-editor-section"
                  aria-labelledby="cover-text-heading"
                >
                  <h3 id="cover-text-heading" className="h4 text-primary-500">
                    Text
                  </h3>
                  {shows('breadcrumb') && (
                    <fieldset className="cover-editor-breadcrumb">
                      <legend className="pgn__form-label">
                        {spec.labels.breadcrumb}
                      </legend>
                      <Form.Group controlId="cover-breadcrumb-parent">
                        <Form.Label className="small">Section</Form.Label>
                        <Form.Control
                          value={data.breadcrumb_parent ?? ''}
                          placeholder={spec.samples.breadcrumb}
                          onChange={(event: ChangeEvent) =>
                            update({ breadcrumb_parent: event.target.value })
                          }
                        />
                      </Form.Group>
                      <Form.Group controlId="cover-breadcrumb-current">
                        <Form.Label className="small">This page</Form.Label>
                        <Form.Control
                          value={data.breadcrumb_current ?? ''}
                          placeholder={spec.samples.breadcrumb_current}
                          onChange={(event: ChangeEvent) =>
                            update({ breadcrumb_current: event.target.value })
                          }
                        />
                      </Form.Group>
                    </fieldset>
                  )}
                  {shows('top_header') && textInput('top_header')}
                  {textInput('main_header')}
                  {shows('subheader') && textInput('subheader')}
                  {shows('context') && textInput('context')}
                  {shows('description') && textInput('description', true)}
                </section>

                <div className="cover-editor-column">
                  {(spec.canAlign ||
                    spec.canChangeBackground ||
                    spec.canMoveImage) && (
                    <section
                      className="cover-editor-section"
                      aria-labelledby="cover-layout-heading"
                    >
                      <h3
                        id="cover-layout-heading"
                        className="h4 text-primary-500"
                      >
                        Layout
                      </h3>
                      {spec.canChangeBackground && (
                        <Form.Group>
                          <Form.RadioSet
                            name="background"
                            value={background}
                            onChange={(event: ChangeEvent) =>
                              update({
                                background: event.target.value as Background,
                              })
                            }
                          >
                            <Form.Label>Background</Form.Label>
                            <Form.Radio value={Background.image}>
                              Photo behind the title
                            </Form.Radio>
                            <Form.Radio value={Background.color}>
                              Solid color, with an optional illustration beside
                              the title
                            </Form.Radio>
                          </Form.RadioSet>
                        </Form.Group>
                      )}
                      {spec.canAlign && (
                        <Form.Group>
                          <Form.RadioSet
                            name="align"
                            value={coverAlign(data)}
                            onChange={(event: ChangeEvent) =>
                              update({ align: event.target.value as Align })
                            }
                            isInline
                          >
                            <Form.Label>Text alignment</Form.Label>
                            <Form.Radio value={Align.left}>Left</Form.Radio>
                            <Form.Radio value={Align.center}>
                              Centered
                            </Form.Radio>
                          </Form.RadioSet>
                        </Form.Group>
                      )}
                      {spec.canMoveImage && (
                        <Form.Group>
                          <Form.RadioSet
                            name="image_position"
                            value={coverImageSide(data)}
                            onChange={(event: ChangeEvent) =>
                              update({
                                image_position: event.target
                                  .value as ImagePosition,
                              })
                            }
                            isInline
                          >
                            <Form.Label>Image side</Form.Label>
                            <Form.Radio value={ImagePosition.left}>
                              Image on the left
                            </Form.Radio>
                            <Form.Radio value={ImagePosition.right}>
                              Image on the right
                            </Form.Radio>
                          </Form.RadioSet>
                        </Form.Group>
                      )}
                    </section>
                  )}

                  <section
                    className="cover-editor-section"
                    aria-labelledby="cover-image-heading"
                  >
                    <h3
                      id="cover-image-heading"
                      className="h4 text-primary-500"
                    >
                      {isIllustration ? 'Illustration' : 'Image'}
                      {!imageRequired && (
                        <span className="small"> (optional)</span>
                      )}
                    </h3>
                    {isIllustration && (
                      <p className="small text-primary-500">
                        A transparent image keeps the cover's impact against the
                        solid background.
                      </p>
                    )}
                    <Field
                      id="cover-media-url"
                      label="Image URL"
                      error={errors.media_url}
                    >
                      <URLFilePickerWrapper<XBlockConfig>
                        setValue={async (media_url) => update({ media_url })}
                        fileTypes={['image']}
                      >
                        <Form.Control
                          value={data.media_url ?? ''}
                          onChange={(event: ChangeEvent) =>
                            update({ media_url: event.target.value })
                          }
                        />
                      </URLFilePickerWrapper>
                    </Field>
                    <Form.Checkbox
                      checked={!!data.image_decorative}
                      onChange={(event: ChangeEvent) =>
                        update({ image_decorative: event.target.checked })
                      }
                    >
                      Decorative: it adds nothing a screen reader user would
                      miss
                    </Form.Checkbox>
                    {!data.image_decorative && (
                      <Field
                        id="cover-media-alt-text"
                        label="Alt text"
                        error={errors.media_alt_text}
                        help="Describe what the image shows, for learners who can't see it."
                      >
                        <Form.Control
                          value={data.media_alt_text ?? ''}
                          onChange={(event: ChangeEvent) =>
                            update({ media_alt_text: event.target.value })
                          }
                        />
                      </Field>
                    )}
                  </section>
                </div>
              </div>
              <CoverPreview cover={data} logoUrl={logoUrl} />
            </div>
          </Stepper.Step>
        </div>

        <div className="xblock-actions cover-editor-actions">
          <Stepper.ActionRow eventKey="variant">
            <Button variant="tertiary" onClick={() => onCancel()}>
              Cancel
            </Button>
            <Stepper.ActionRow.Spacer />
            <Button variant="primary" onClick={() => setStep('content')}>
              Continue
            </Button>
          </Stepper.ActionRow>
          <Stepper.ActionRow eventKey="content">
            <Button
              variant="outline-primary"
              onClick={() => setStep('variant')}
            >
              Back
            </Button>
            <Stepper.ActionRow.Spacer />
            <Button variant="tertiary" onClick={() => onCancel()}>
              Cancel
            </Button>
            <Button variant="primary" onClick={save} disabled={saving}>
              Save
            </Button>
          </Stepper.ActionRow>
        </div>
      </Stepper>
    </div>
  );
};
