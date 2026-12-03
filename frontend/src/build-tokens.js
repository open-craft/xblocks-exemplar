import {
  initializeStyleDictionary,
  getTokensStudioTransforms,
  colorTransform,
} from '@openedx/paragon/tokens/style-dictionary.js';

import * as fs from 'node:fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { markdownTable } from 'markdown-table';

const paragonPackageDir = dirname(
  fileURLToPath(import.meta.resolve('@openedx/paragon/package.json')),
);

function renderDocs(title, tokens) {
  const rows = tokens.map((t) => [
    `\`--${t.name}\``,
    `\`${t.$value}\``,
    `\`${t?.original?.$value ?? ''}\``,
    t.$description,
  ]);
  return (
    `## ${title}\n\n` +
    markdownTable([['Name', 'Final Value', 'Value', 'Description'], ...rows])
  );
}
async function main() {
  const StyleDictionary = await initializeStyleDictionary({
    themes: ['light'],
  });
  const baseConfig = {
    hooks: {
      preprocessors: {
        log: (dictionary) => (
          console.dir(dictionary.size['border'], { depth: null }), dictionary
        ),
      },
      formats: {
        // This hook will be used to format the tokens as Markdown Docs
        docs: ({ dictionary, options }) =>
          renderDocs(options.block, dictionary.allTokens),
      },
    },
    include: [
      // Load all core Paragon tokens
      path.resolve(paragonPackageDir, 'tokens/src/core/**/*.json'),
      path.resolve(paragonPackageDir, 'tokens/src/core/**/*.toml'),
      path.resolve(paragonPackageDir, `tokens/src/themes/light/**/*.json`),
      path.resolve(paragonPackageDir, `tokens/src/themes/light/**/*.toml`),
    ],
    parsers: ['toml-parser'],
    preprocessors: [
      // Checks for tokens that our tokens reference and annotates them so they
      // are included in the output.
      'pgn-annotate-token-extensions-with-references',
      'tokens-studio',
      // "log"
    ],
    expand: {
      typesMap: (await getTokensStudioTransforms()).expandTypesMap,
    },
    platforms: {
      docs: {
        transformGroup: 'paragon-css-app',
        buildPath: `../../docs/tokens/`,
      },
      css: {
        prefix: '',
        transformGroup: 'paragon-css-app',
        buildPath: `./`,
        options: {
          fileHeader: 'customFileHeader',
        },
      },
    },
    log: {
      verbosity: 'verbose',
    },
  };

  const blockVariants = (
    await Array.fromAsync(fs.promises.glob('./**/tokens/variants/*.toml'))
  ).map((path) => {
    const [block, variant] = path.split('/tokens/variants/');
    return { block, variant: variant.replace('.toml', '') };
  });

  const getXBlockStyleDictionaryConfig = (block) => ({
    ...baseConfig,
    source: [
      `./${block}/tokens/default.toml`,
      `./${block}/tokens/default/*.toml`,
    ],
    platforms: {
      docs: {
        ...baseConfig.platforms.docs,
        files: [
          {
            destination: `${block}/tokens.md`,
            format: 'docs',
            options: {
              block: `Tokens for ${block} XBlock`,
            },
            filter: (token) => token.isSource,
          },
        ],
      },
      css: {
        ...baseConfig.platforms.css,
        files: [
          {
            format: 'css/variables',
            destination: `${block}/styles/variables.css`,
            filter: 'isSource',
            options: {
              selector: `.${block}`,
              outputReferences: true,
            },
          },
        ],
      },
    },
  });

  const getVariantStyleDictionaryConfig = (block, variant) => ({
    ...baseConfig,
    source: [`./${block}/tokens/variants/${variant}.toml`],
    platforms: {
      docs: {
        ...baseConfig.platforms.docs,
        files: [
          {
            destination: `${block}/variants/${variant}.md`,
            format: 'docs',
            options: {
              block: `Tokens Variants for ${variant} of ${block} XBlock`,
            },
            // This is different from setting this to `isSource` because
            // `isSource` includes tokens that are referenced by other tokens,
            // which we don't want to document.
            filter: (token) => token.isSource,
          },
        ],
      },
      css: {
        ...baseConfig.platforms.css,
        files: [
          {
            format: 'css/variables',
            destination: `${block}/styles/variants/${variant}.css`,
            filter: 'isSource',
            options: {
              selector: `.variant-${variant}`,
              outputReferences: true,
            },
          },
        ],
      },
    },
  });

  await Promise.all(
    blockVariants.map(async ({ block, variant }) => {
      const config = getVariantStyleDictionaryConfig(block, variant);
      const sd = new StyleDictionary(config);
      await sd.cleanAllPlatforms();
      await sd.buildAllPlatforms();
    }),
  );
  await Promise.all(
    blockVariants
      .map(({ block, variant }) => block)
      .map(async (block) => {
        const config = getXBlockStyleDictionaryConfig(block);
        const sd = new StyleDictionary(config);
        await sd.cleanAllPlatforms();
        await sd.buildAllPlatforms();
      }),
  );
}

main();
