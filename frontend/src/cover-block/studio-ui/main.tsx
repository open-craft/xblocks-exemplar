import {
  createXBlockRoot,
  getRoot,
  saveStudioBlock,
  type XBlockRuntime,
} from '@opencraft/xblock-react-utils';
import type { XBlockConfig } from '@/types.ts';
import { XBlockConfigContext } from '@/lib/context.ts';
import { App, type EditorData } from './App.tsx';
import styles from './style.scss?inline';
import type { CoverBlockFields } from '../apiTypes.ts';

export const renderBlock = (
  runtime: XBlockRuntime,
  element: Element,
  context: { data: EditorData; config: XBlockConfig; logo_url?: string },
) => {
  const saveUrl = runtime.handlerUrl(getRoot(element), 'studio_save');
  const save = (data: CoverBlockFields) =>
    saveStudioBlock<CoverBlockFields>({
      saveUrl,
      data,
      runtime,
      errorMessage: 'Some fields need attention before the cover can be saved.',
    });
  const cancel = () => runtime.notify('cancel', {});

  createXBlockRoot({ runtime, element, config: context.config, styles })(
    <XBlockConfigContext.Provider value={context.config}>
      <App
        initialData={context.data}
        logoUrl={context.logo_url}
        onSave={save}
        onCancel={cancel}
      />
    </XBlockConfigContext.Provider>,
  );
};
