import App from './App.tsx';
import {
  createXBlockRoot,
  type XBlockConfig,
  type XBlockRuntime,
} from '@opencraft/xblock-react-utils';
import type { CoverBlockFields } from '../apiTypes.ts';
import styles from './style.scss?inline';

export const renderBlock = (
  element: Element,
  runtime: XBlockRuntime,
  context: { data: CoverBlockFields; config: XBlockConfig; logo_url?: string },
) => {
  createXBlockRoot({ runtime, element, config: context.config, styles })(
    <App cover={context.data} logoUrl={context.logo_url} />,
  );
};
