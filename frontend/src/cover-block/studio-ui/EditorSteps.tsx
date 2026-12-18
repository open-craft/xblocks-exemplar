import { Bubble, Icon } from '@openedx/paragon';
import { Check, Error as ErrorIcon } from '@openedx/paragon/icons';

export interface EditorStep<Key extends string> {
  key: Key;
  title: string;
  hasError?: boolean;
}

interface Props<Key extends string> {
  steps: EditorStep<Key>[];
  active: Key;
  completedBefore: number;
  onSelect: (key: Key) => void;
}

export function EditorSteps<Key extends string>({
  steps,
  active,
  completedBefore,
  onSelect,
}: Props<Key>) {
  return (
    <nav className="pgn__stepper-header cover-editor-steps" aria-label="Steps">
      <ol className="pgn__stepper-header-step-list">
        {steps.map((step, index) => {
          const isActive = step.key === active;
          const isComplete = index < completedBefore && !isActive;
          const marker = step.hasError ? (
            <Icon src={ErrorIcon} />
          ) : isComplete ? (
            <Icon src={Check} />
          ) : (
            <span>{index + 1}</span>
          );
          const content = (
            <>
              <Bubble
                variant={step.hasError ? 'error' : 'primary'}
                disabled={!isActive}
              >
                {marker}
              </Bubble>
              <span className="pgn__stepper-header-step-title-description">
                <span className="pgn__stepper-header-step-title">
                  {step.title}
                </span>
              </span>
            </>
          );
          const classes = [
            'pgn__stepper-header-step',
            isActive && 'pgn__stepper-header-step-active',
            step.hasError && 'pgn__stepper-header-step-has-error',
            isComplete && 'pgn__stepper-header-step-complete',
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <li key={step.key} className="cover-editor-step">
              {index > 0 && (
                <span aria-hidden="true" className="pgn__stepper-header-line" />
              )}
              {isActive ? (
                <span className={classes} aria-current="step">
                  {content}
                </span>
              ) : (
                <button
                  type="button"
                  className={`${classes} cover-editor-step-button`}
                  onClick={() => onSelect(step.key)}
                >
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
