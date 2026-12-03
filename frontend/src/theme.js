import {
  initializeStyleDictionary,
  getTokensStudioTransforms,
  colorTransform,
} from "@openedx/paragon/tokens/style-dictionary.js";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.resolve('@openedx/paragon/package.json')));
console.log(__dirname);
console.log(path.resolve(__dirname, "tokens/src/core/**/*.json"));

async function main() {
  const StyleDictionary = await initializeStyleDictionary({ themes: [] });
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
        buildPath: `out/`,
        options: {
          fileHeader: "customFileHeader",
        },
      },
    },
    log: {
      verbosity: "verbose",
    },
  };

  const getStyleDictionaryConfig = (block, variant) => ({
    ...coreConfig,
    include: [
      ...coreConfig.include,
      path.resolve(__dirname, `tokens/src/themes/light/**/*.json`),
      path.resolve(__dirname, `tokens/src/themes/light/**/*.toml`),
    ],
    source: [
      `./tokens/${block}/${variant}.json`,
      `./tokens/${block}/${variant}.toml`,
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
        files: [
          {
            format: "css/variables",
            destination: `themes/${block}/${variant}.css`,
            // filter: transformSourceTokensOnly
            //   ? `isSource.${variant}`
            //   : `isThemeVariant.${variant}`,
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
    ["variant1", "variant2"].map(async (variant) => {
      const config = getStyleDictionaryConfig("cover-block", variant);
      console.log(config);
      const sd = new StyleDictionary(config);
      await sd.cleanAllPlatforms();
      await sd.buildAllPlatforms();
    }),
  );
}

main();
