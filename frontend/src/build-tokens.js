import {
  initializeStyleDictionary,
  getTokensStudioTransforms,
} from '@openedx/paragon/tokens/style-dictionary.js';

import * as fs from 'node:fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const paragonPackageDir = dirname(
  fileURLToPath(import.meta.resolve('@openedx/paragon/package.json')),
);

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

async function buildDocsJson() {
  const config = {
    ...baseConfig,
    hooks: {
      formats: {
        jsonDocs: ({ dictionary }) => {
          return JSON.stringify(
            dictionary.allTokens.map((token) => ({
              name: token.name,
              value: token.$value,
              type: token.$type,
              originalValue: token?.original?.$value ?? null,
              description: token.$description,
              block: token.filePath.split('/tokens/')[0],
              variant:
                token.filePath
                  .split('/tokens/palettes/')?.[1]
                  ?.replace('.toml', '') ?? null,
            })),
            null,
            2,
          );
        },
      },
    },
    source: [
      `./**/tokens/default.toml`,
      `./**/tokens/default/*.toml`,
      `./**/tokens/palettes/*.toml`,
    ],
    platforms: {
      jsonDocs: {
        transformGroup: 'paragon-css-app',
        buildPath: '../../docs/tokens/',
        files: [
          {
            destination: 'tokens.json',
            format: 'jsonDocs',
            filter: (token) => token.isSource,
          },
        ],
      },
    },
  };
  const sd = new StyleDictionary(config);
  await sd.cleanAllPlatforms();
  await sd.buildAllPlatforms();
}

async function buildPalettes(block, palettes) {
  await Promise.all(
    palettes.map(async (palette) => {
      const config = getPaletteStyleDictionaryConfig(block, palette);
      const sd = new StyleDictionary(config);
      await sd.cleanAllPlatforms();
      await sd.buildAllPlatforms();
    }),
  );
}

async function buildBlock(block, palettes) {
  await buildPalettes(block, palettes);

  const config = getXBlockStyleDictionaryConfig(block);
  const sd = new StyleDictionary(config);
  await sd.cleanAllPlatforms();
  await sd.buildAllPlatforms();
}

async function main() {
  const blockPalettes = (
    await Array.fromAsync(fs.promises.glob('./**/tokens/palettes/*.toml'))
  ).map((path) => {
    const [block, palette] = path.split('/tokens/palettes/');
    return { block, palette: palette.replace('.toml', '') };
  });

  const blocks = [...new Set(blockPalettes.map(({ block }) => block))];

  await Promise.all(
    blocks.map(async (block) => [
      block,
      await buildBlock(
        block,
        blockPalettes
          .filter(({ block: b }) => b === block)
          .map(({ palette }) => palette),
      ),
    ]),
  );
  await buildDocsJson();
}

const getXBlockStyleDictionaryConfig = (block) => ({
  ...baseConfig,
  source: [
    `./${block}/tokens/default.toml`,
    `./${block}/tokens/default/*.toml`,
  ],
  platforms: {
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

const getPaletteStyleDictionaryConfig = (block, palette) => ({
  ...baseConfig,
  source: [`./${block}/tokens/palettes/${palette}.toml`],
  platforms: {
    css: {
      ...baseConfig.platforms.css,
      files: [
        {
          format: 'css/variables',
          destination: `${block}/styles/palettes/${palette}.css`,
          filter: 'isSource',
          options: {
            selector: `.palette-${palette}`,
            outputReferences: true,
          },
        },
      ],
    },
  },
});

await main();
