import {
  initializeStyleDictionary,
  getTokensStudioTransforms,
  colorTransform,
} from "@openedx/paragon/tokens/style-dictionary.js";

import * as fs from 'node:fs';
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { markdownTable } from 'markdown-table';

const __dirname = dirname(fileURLToPath(import.meta.resolve('@openedx/paragon/package.json')));

function renderDocs(title, tokens) {
  const rows = tokens.map((t) => [
    `\`--${t.name}\``,
    `\`${t.$value}\``,
    `\`${t.original.$value}\``,
    t.$description,
  ]);
  return `## ${title}\n\n` + markdownTable([['Name', 'Final Value', 'Value', 'Description'], ...rows]);
}
async function main() {
  const StyleDictionary = await initializeStyleDictionary({ themes: ['light'] });
  const baseConfig = {
    hooks: {
      formats: {
        "docs": ({ dictionary, options }) => renderDocs(options.block, dictionary.allTokens),
      }
    },
    include: [
      path.resolve(__dirname, "tokens/src/core/**/*.json"),
      path.resolve(__dirname, "tokens/src/core/**/*.toml"),
      path.resolve(__dirname, `tokens/src/themes/light/**/*.json`),
      path.resolve(__dirname, `tokens/src/themes/light/**/*.toml`),
    ],
    source: [],
    parsers: ["toml-parser"],
    preprocessors: [
      "pgn-annotate-token-extensions-with-references",
      "tokens-studio",
    ],
    expand: {
      typesMap: (await getTokensStudioTransforms()).expandTypesMap,
    },
    transform: {
      "color/sass-color-functions": {
        ...StyleDictionary.hooks.transforms["color/sass-color-functions"],
        transform: (token) => colorTransform(token, themeVariant),
      },
    },
    platforms: {
      docs: {
        transformGroup: "paragon-css-app",
        buildPath: `../../docs/theming/`,
      },
      css: {
        prefix: "",
        transformGroup: "paragon-css-app",
        buildPath: `./`,
        options: {
          fileHeader: "customFileHeader",
        },
      },
    },
    log: {
      verbosity: "verbose",
    },
  };


  const blockVariants = (await Array.fromAsync(fs.promises.glob('./**/tokens/variants/*.toml'))).map(
    path => {
      const [block, variant] = path.split('/tokens/variants/');
      return { block, variant: variant.replace('.toml', '') };
    }
  );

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
            format: "docs",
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
            format: "css/variables",
            destination: `${block}/styles/variables.css`,
            filter: (token) => token.isSource,
            options: {
              selector: `.${block}`,
              outputReferences: true,
            },
          },
        ],
      },
    },
  })

  const getVariantStyleDictionaryConfig = (block, variant) => ({
    ...baseConfig,
    source: [
      `./${block}/tokens/variants/${variant}.toml`,
    ],
    platforms: {
      docs: {
        ...baseConfig.platforms.docs,
        files: [
          {
            destination: `${block}/variants/${variant}.md`,
            format: "docs",
            options: {
              block: `Tokens Variants for ${variant} of ${block} XBlock`,
            },
            filter: (token) => token.isSource,

          },
        ],
      },
      css: {
        ...baseConfig.platforms.css,
        files: [
          {
            format: "css/variables",
            destination: `${block}/styles/variants/${variant}.css`,
            filter: (token) => token.isSource,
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
    })
  );
  await Promise.all(
    blockVariants.map(({ block, variant }) => block).map(async (block) => {
      const config = getXBlockStyleDictionaryConfig(block);
      const sd = new StyleDictionary(config);
      await sd.cleanAllPlatforms();
      await sd.buildAllPlatforms();
    })
  );
}

main();
