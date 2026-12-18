import type { Variant } from '../apiTypes.ts';
import { VARIANT_ORDER, VARIANTS, type Level } from '../variants.ts';

const LEVELS: Level[] = ['Course', 'Section', 'Lesson', 'Other'];

type VariantPickerProps = {
  value: Variant;
  onChange: (variant: Variant) => void;
};

const Thumbnail = ({ variant }: { variant: Variant }) => {
  const spec = VARIANTS[variant];
  return (
    <span
      aria-hidden="true"
      className={[
        'variant-thumb',
        `variant-thumb--${spec.layout}`,
        `variant-thumb--${spec.surface}`,
        spec.short && 'variant-thumb--short',
        spec.imageSide === 'left' && 'variant-thumb--image-left',
        spec.align === 'center' && 'variant-thumb--center',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="variant-thumb-text">
        <span className="variant-thumb-line variant-thumb-line--short" />
        <span className="variant-thumb-line variant-thumb-line--title" />
        <span className="variant-thumb-line" />
      </span>
      <span className="variant-thumb-image" />
    </span>
  );
};

export const VariantPicker = ({ value, onChange }: VariantPickerProps) => (
  <fieldset className="variant-picker">
    <legend className="h4 text-primary-500">Page type</legend>
    <p className="text-primary-500 small">
      Every page opens the same way, so learners always know where they are. The
      page type sets the cover's layout, colors and icon.
    </p>
    {LEVELS.map((level) => (
      <div key={level} className="variant-level">
        <p className="variant-level-name">{level}</p>
        <div className="variant-cards">
          {VARIANT_ORDER.filter(
            (variant) => VARIANTS[variant].level === level,
          ).map((variant) => {
            const spec = VARIANTS[variant];
            const id = `variant-${variant}`;
            return (
              <label key={variant} className="variant-card" htmlFor={id}>
                <input
                  id={id}
                  type="radio"
                  name="variant"
                  value={variant}
                  checked={value === variant}
                  onChange={() => onChange(variant)}
                  aria-describedby={
                    value === variant ? 'variant-definition' : undefined
                  }
                />
                <Thumbnail variant={variant} />
                <span className="variant-card-label">{spec.label}</span>
              </label>
            );
          })}
        </div>
      </div>
    ))}
    <p
      id="variant-definition"
      className="variant-definition"
      aria-live="polite"
    >
      <strong>{VARIANTS[value].label}:</strong> {VARIANTS[value].definition}
    </p>
  </fieldset>
);
