import { useLayoutEffect, useRef, useState } from 'react';
import { Form } from '@openedx/paragon';

import type { CoverBlockFields } from '../apiTypes.ts';
import { Cover } from '../student-ui/Cover.tsx';

const WIDTHS = { desktop: 1280, tablet: 744, phone: 390 } as const;
type Device = keyof typeof WIDTHS;

type CoverPreviewProps = {
  cover: CoverBlockFields;
  logoUrl?: string;
};

export const CoverPreview = ({ cover, logoUrl }: CoverPreviewProps) => {
  const [device, setDevice] = useState<Device>('desktop');
  const frameRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ scale: 1, height: 0 });
  const width = WIDTHS[device];

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const rendered = coverRef.current;
    if (!frame || !rendered) return;
    const measure = () => {
      const scale = Math.min(1, frame.clientWidth / width) || 1;
      setFit({ scale, height: rendered.offsetHeight * scale });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(rendered);
    return () => observer.disconnect();
  }, [width]);

  return (
    <section className="cover-preview" aria-labelledby="cover-preview-heading">
      <div className="cover-preview-bar">
        <h3 id="cover-preview-heading" className="h4 text-primary-500">
          Preview
        </h3>
        <Form.RadioSet
          name="preview-device"
          value={device}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
            setDevice(event.target.value as Device)
          }
          isInline
          aria-label="Preview width"
        >
          <Form.Radio value="desktop">Desktop</Form.Radio>
          <Form.Radio value="tablet">Tablet</Form.Radio>
          <Form.Radio value="phone">Phone</Form.Radio>
        </Form.RadioSet>
      </div>
      <p className="small text-muted mb-2">
        {width}px wide
        {fit.scale < 1 && `, shown at ${Math.round(fit.scale * 100)}%`}
      </p>
      <div
        ref={frameRef}
        className="cover-preview-frame"
        style={{ height: fit.height || undefined }}
        aria-hidden="true"
        {...{ inert: '' }}
      >
        <div
          ref={coverRef}
          className="cover-preview-scaler"
          style={{ width, transform: `scale(${fit.scale})` }}
        >
          <div className="cover-block">
            <Cover cover={cover} logoUrl={logoUrl} />
          </div>
        </div>
      </div>
    </section>
  );
};
