import {
  initializeStyleDictionary,
  getTokensStudioTransforms,
  colorTransform,
} from "@openedx/paragon/tokens/style-dictionary.js";
import { replace } from 'formik';
import * as fs from 'node:fs';
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.resolve('@openedx/paragon/package.json')));

async function main() {
  const StyleDictionary = await initializeStyleDictionary({ themes: ['light'] });
  const coreConfig = {
    include: [
      path.resolve(__dirname, "tokens/src/core/**/*.json"),
      path.resolve(__dirname, "tokens/src/core/**/*.toml"),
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
    platforms: {
      css: {
        prefix: "",
        transformGroup: "paragon-css",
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
  console.log(blockVariants)
  // return

  const getVariantStyleDictionaryConfig = (block, variant) => ({
    ...coreConfig,
    include: [
      ...coreConfig.include,
      path.resolve(__dirname, `tokens/src/themes/light/**/*.json`),
      path.resolve(__dirname, `tokens/src/themes/light/**/*.toml`),
    ],
    source: [
      `./${block}/tokens/variants/${variant}.json`,
      `./${block}/tokens/variants/${variant}.toml`,
    ],
    transform: {
      "color/sass-color-functions": {
        ...StyleDictionary.hooks.transforms["color/sass-color-functions"],
        transform: (token) => colorTransform(token, themeVariant),
      },
    },
    platforms: {
      css: {
        ...coreConfig.platforms.css,
        prefix:'',
        transformGroup: 'paragon-css-app',
        files: [
          {
            format: "css/variables",
            destination: `${block}/student-ui/styles/variants/${variant}.css`,
            // There is already a transform that will add the pgn prefix for
            // non-source tokens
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
    }),
  );
}

main();
