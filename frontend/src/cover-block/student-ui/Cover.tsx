import {
  Background,
  ImagePosition,
  Variant,
  type CoverBlockFields,
} from '../apiTypes.ts';
import Separator from './components/Separator.tsx';
import {
  coverAlign,
  coverBackground,
  coverImageSide,
  paragraphs,
  VARIANTS,
  type TextField,
} from '../variants.ts';

type CoverProps = {
  cover: CoverBlockFields;
  logoUrl?: string;
};

export const Cover = ({ cover, logoUrl }: CoverProps) => {
  const spec = VARIANTS[cover?.variant];
  if (!spec) return null;
  if (cover.variant === Variant.separator) return <Separator {...cover} />;
  const shows = (field: TextField) => spec.text.includes(field);
  const align = coverAlign(cover);
  const background = coverBackground(cover);
  const imageUrl = cover.media_url ?? '';
  const topHeader = shows('top_header') ? cover.top_header : '';
  const context = shows('context') ? cover.context : '';
  const description = shows('description') ? paragraphs(cover.description) : [];
  const breadcrumb = shows('breadcrumb')
    ? [cover.breadcrumb_parent, cover.breadcrumb_current].filter(Boolean)
    : [];
  const isColor = spec.layout === 'hero' && background === Background.color;

  const classes = [
    'cover',
    `cover--${cover.variant}`,
    `cover--${spec.layout}`,
    `cover--${spec.surface}`,
    `cover--align-${align}`,
    spec.layout === 'hero' && `cover--bg-${isColor ? 'color' : 'image'}`,
    spec.short && 'cover--short',
    coverImageSide(cover) === ImagePosition.left && 'cover--image-left',
    !imageUrl && 'cover--no-image',
  ].filter(Boolean);

  return (
    <header className={classes.join(' ')}>
      <div className="cover-inner">
        <div className="cover-text">
          {spec.logo && logoUrl && (
            <img className="cover-logo" src={logoUrl} alt="" />
          )}
          {spec.icon && (
            <span
              className="cover-icon material-icons-outlined"
              aria-hidden="true"
            >
              {spec.icon}
            </span>
          )}
          {breadcrumb.length > 0 && (
            <p className="cover-breadcrumb">
              {breadcrumb.map((part, index) => (
                <span key={index} className="cover-breadcrumb-part">
                  {part}
                </span>
              ))}
            </p>
          )}
          {topHeader && <p className="cover-top-header">{topHeader}</p>}
          <h2 className="cover-title">{cover.main_header}</h2>
          {context && <p className="cover-context">{context}</p>}
          {description.map((paragraph, index) => (
            <p key={index} className="cover-description">
              {paragraph}
            </p>
          ))}
        </div>
        {imageUrl && (
          <div className="cover-media">
            <img
              src={imageUrl}
              alt={cover.image_decorative ? '' : (cover.media_alt_text ?? '')}
            />
          </div>
        )}
      </div>
    </header>
  );
};
