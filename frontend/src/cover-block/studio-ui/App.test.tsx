import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  mockRuntime,
  render,
  waitFor,
  within,
} from '@opencraft/xblock-react-utils/testing';
import userEvent from '@testing-library/user-event';
import type { XBlockConfig } from '@/types.ts';
import { Variant, type CoverBlockFields } from '../apiTypes.ts';
import { App, type EditorData } from './App.tsx';
import { renderBlock } from './main.tsx';

const makeData = (
  overrides: Partial<CoverBlockFields> = {},
): CoverBlockFields => ({
  display_name: 'Cover',
  variant: Variant.lesson_unit,
  main_header: 'Cardiovascular Systems',
  breadcrumb_parent: 'Section 1',
  breadcrumb_current: 'Lesson 1.1',
  description: 'The systems that keep the body in balance.',
  media_url: '',
  ...overrides,
});

const saved = (overrides: Partial<CoverBlockFields> = {}): EditorData => ({
  ...makeData(overrides),
  isConfigured: true,
});

const renderApp = (
  data: EditorData = makeData(),
  onSave = vi
    .fn<(data: CoverBlockFields) => Promise<unknown>>()
    .mockResolvedValue({}),
) => {
  const screen = render(
    <App initialData={data} onSave={onSave} onCancel={vi.fn()} />,
  );
  const user = userEvent.setup();
  const button = (name: string) => screen.getByRole('button', { name });
  const choose = async (type: RegExp) => {
    await user.click(screen.getByRole('radio', { name: type }));
    await user.click(button('Continue'));
  };
  const preview = () =>
    screen
      .getByRole('region', { name: 'Preview' })
      .querySelector<HTMLElement>('.cover-preview-scaler')!;
  return { ...screen, onSave, user, button, choose, preview };
};

describe('Cover editor', () => {
  it('starts a new block on the page type step, with all eleven types', () => {
    const { getAllByRole, getByRole } = renderApp();
    expect(getAllByRole('radio')).toHaveLength(11);
    expect(getByRole('radio', { name: /Lesson unit/ })).toBeChecked();
    expect(getByRole('button', { name: 'Continue' })).toBeInTheDocument();
  });

  it('continues to the fields the chosen page type uses, keeping the text', async () => {
    const { getByLabelText, getByText, choose } = renderApp();
    await choose(/Section summary/);
    expect(getByText('Section summary', { selector: 'strong' })).toBeVisible();
    expect(getByLabelText('Course name')).toBeInTheDocument();
    expect(getByLabelText('Subtitle')).toHaveValue(
      'The systems that keep the body in balance.',
    );
  });

  it('fills in the design lead-in, and swaps it with the page type', async () => {
    const { getByLabelText, getByRole, button, choose, user } = renderApp();
    await choose(/Course introduction/);
    expect(getByLabelText('Lead-in')).toHaveValue('Welcome to');

    await user.click(button('Back'));
    await choose(/Course conclusion/);
    expect(getByLabelText('Lead-in')).toHaveValue('You’ve finished');

    await user.click(button('Back'));
    await choose(/Section introduction/);
    expect(getByLabelText('Section number')).toHaveValue('');

    await user.type(getByLabelText('Section number'), 'Part A');
    await user.click(button('Back'));
    await user.click(getByRole('radio', { name: /Course introduction/ }));
    await user.click(button('Continue'));
    expect(getByLabelText('Lead-in')).toHaveValue('Part A');
  });

  it('opens a saved block on its content, and can go back to change type', async () => {
    const { getByLabelText, getByRole, button, user } = renderApp(saved());
    expect(getByLabelText('Section')).toHaveValue('Section 1');
    await user.click(button('Back'));
    await user.click(getByRole('radio', { name: /Lesson quiz/ }));
    await user.click(button('Continue'));
    expect(getByLabelText('Lesson name')).toBeInTheDocument();
    await user.click(button('Change'));
    expect(getByRole('radio', { name: /Lesson quiz/ })).toBeChecked();
  });

  it('previews the cover beside the form as the author types', async () => {
    const { getByLabelText, getByRole, preview, user } = renderApp(saved());
    expect(preview().querySelector('.cover-title')).toHaveTextContent(
      'Cardiovascular Systems',
    );
    await user.clear(getByLabelText('Unit name'));
    await user.type(getByLabelText('Unit name'), 'Lymphatic Systems');
    expect(preview().querySelector('.cover-title')).toHaveTextContent(
      'Lymphatic Systems',
    );
    expect(preview()).toHaveStyle({ width: '1280px' });
    await user.click(getByRole('radio', { name: 'Phone' }));
    expect(preview()).toHaveStyle({ width: '390px' });
  });

  it('hides the preview, a picture of the result, from assistive technology', () => {
    const { preview } = renderApp(saved());
    expect(preview().parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it.each<[RegExp, string[]]>([
    [
      /Section introduction/,
      ['Left', 'Centered', 'Image on the left', 'Image on the right'],
    ],
    [/Course introduction/, ['Photo behind the title', 'Solid color']],
  ])('%s offers its layout options', async (type, options) => {
    const { getByRole, choose } = renderApp();
    await choose(type);
    const layout = getByRole('region', { name: 'Layout' });
    const labels = [...layout.querySelectorAll('input[type=radio]')].map(
      (input) => input.closest('.pgn__form-radio')?.textContent?.trim(),
    );
    expect(labels).toEqual(
      options.map((option) => expect.stringContaining(option)),
    );
  });

  it('marks the image optional only where the design allows', async () => {
    const { getByRole, button, choose, user } = renderApp();
    await choose(/Lesson unit/);
    expect(
      getByRole('heading', { name: /Image \(optional\)/ }),
    ).toBeInTheDocument();
    await user.click(button('Back'));
    await choose(/Course introduction/);
    await user.click(getByRole('radio', { name: /Solid color/ }));
    expect(
      getByRole('heading', { name: /Illustration \(optional\)/ }),
    ).toBeInTheDocument();
  });

  it('shows color pickers only for separators', async () => {
    const { getByLabelText, queryByLabelText, button, choose, user } =
      renderApp();
    await choose(/Section introduction/);
    expect(queryByLabelText('Main header color')).toBeNull();
    await user.click(button('Back'));
    await choose(/Separator/);
    expect(getByLabelText('Top header color')).toBeInTheDocument();
    expect(getByLabelText('Main header color')).toBeInTheDocument();
    expect(getByLabelText('Subheader color')).toBeInTheDocument();
    expect(getByLabelText('Description color')).toBeInTheDocument();
  });

  it('saves the cover without the editor-only data', async () => {
    const { getByRole, getByLabelText, onSave, button, user } =
      renderApp(saved());
    await user.click(getByRole('radio', { name: 'Left' }));
    await user.clear(getByLabelText('Unit name'));
    await user.type(getByLabelText('Unit name'), 'Lymphatic Systems');
    await user.click(button('Save'));
    expect(onSave).toHaveBeenCalledWith(
      makeData({ main_header: 'Lymphatic Systems', align: 'left' as never }),
    );
  });

  it('asks for an image and its description before saving', async () => {
    const {
      getByRole,
      getByLabelText,
      getByText,
      onSave,
      button,
      choose,
      user,
    } = renderApp();
    await choose(/Section test/);
    await user.click(button('Save'));
    expect(getByText('This page type needs an image.')).toBeInTheDocument();

    await user.type(getByLabelText('Image URL'), 'https://example.com/a.png');
    await user.click(button('Save'));
    expect(
      getByText(
        'Describe the image, or mark it as decorative if it adds nothing.',
      ),
    ).toBeInTheDocument();

    await user.click(getByRole('checkbox', { name: /Decorative/ }));
    await user.click(button('Save'));
    expect(onSave).toHaveBeenCalledOnce();
  });

  it('shows the server errors next to their fields', async () => {
    const onSave = vi.fn().mockRejectedValue({
      responseJSON: { error: { main_header: 'Too long.' } },
    });
    const { getByText, button, user } = renderApp(saved(), onSave);
    await user.click(button('Save'));
    expect(getByText('Too long.')).toBeInTheDocument();
  });

  it('shows a general error when the save fails without field errors', async () => {
    const onSave = vi.fn().mockRejectedValue({ status: 500 });
    const { getByRole, button, user } = renderApp(saved(), onSave);
    await user.click(button('Save'));
    expect(getByRole('alert')).toHaveTextContent('could not be saved');
  });

  it('opens on the page type step when the saved variant is unknown', () => {
    const { getByRole } = renderApp(saved({ variant: 'retired' as Variant }));
    expect(getByRole('radio', { name: /Lesson unit/ })).toBeChecked();
    expect(getByRole('button', { name: 'Continue' })).toBeInTheDocument();
  });
});

describe('Cover editor in Studio', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const renderInStudio = async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ json: () => Promise.resolve({}) }),
    );
    const runtime = mockRuntime();
    const element = document.createElement('div');
    document.body.appendChild(element);
    renderBlock(runtime, element, {
      data: saved(),
      config: {} as XBlockConfig,
    });
    const root = await waitFor(() => {
      const found =
        element.shadowRoot?.querySelector<HTMLElement>('.xblock-root');
      expect(found).toBeTruthy();
      return found!;
    });
    const editor = within(root);
    const button = (name: string) => editor.findByRole('button', { name });
    return { runtime, button, user: userEvent.setup() };
  };

  it('tells Studio when the save is done', async () => {
    $.mockjax({
      url: '/handler/studio_save',
      method: 'POST',
      responseText: { result: 'success' },
    });
    const { runtime, button, user } = await renderInStudio();
    await user.click(await button('Save'));
    await waitFor(() =>
      expect(runtime.notify).toHaveBeenCalledWith('save', { state: 'end' }),
    );
  });

  it('tells Studio when the author cancels', async () => {
    const { runtime, button, user } = await renderInStudio();
    await user.click(await button('Cancel'));
    expect(runtime.notify).toHaveBeenCalledWith('cancel', {});
  });
});
