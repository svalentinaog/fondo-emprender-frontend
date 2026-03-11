type Primitive = string | number;
interface Token {
  value?: Primitive;
  $value?: Primitive;
  original?: { $value?: Primitive };
  name: string;
}
interface FormatArgs {
  dictionary: { allTokens: Token[] };
}

const config = {
  source: ["src/config/tokens/**/*.json"],
  hooks: {
    formats: {
      "css/tailwind-v4": ({ dictionary }: FormatArgs) => {
        let css =
          "/* Auto-generado por Style Dictionary para Tailwind v4 */\n@theme {\n";

        dictionary.allTokens.forEach((token: Token) => {
          const rawValue =
            token.value ?? token.$value ?? token.original?.$value;
          let finalValue = rawValue;

          if (
            typeof rawValue === "string" &&
            rawValue.startsWith("{") &&
            rawValue.endsWith("}")
          ) {
            const aliasName = rawValue.slice(1, -1).replace(/\./g, "-");
            finalValue = `var(--${aliasName})`;
          } else if (!isNaN(Number(rawValue)) && rawValue !== "") {
            finalValue = `${rawValue}px`;
          }

          const name = token.name;

          if (name.startsWith("color-")) {
            css += `  --color-${name.replace("color-", "")}: ${finalValue};\n`;
          } else if (name.startsWith("spacing-")) {
            css += `  --spacing-${name.replace("spacing-", "")}: ${finalValue};\n`;
          } else if (name.startsWith("radius-")) {
            css += `  --radius-${name.replace("radius-", "")}: ${finalValue};\n`;
          } else if (name.startsWith("typography-font-size-")) {
            css += `  --text-${name.replace("typography-font-size-", "")}: ${finalValue};\n`;
          } else if (name.startsWith("typography-line-height-")) {
            css += `  --leading-${name.replace("typography-line-height-", "")}: ${finalValue};\n`;
          } else {
            css += `  --${name}: ${finalValue};\n`;
          }
        });

        css += "}\n";
        return css;
      },
    },
  },
  platforms: {
    css: {
      transforms: ["attribute/cti", "name/kebab"],
      buildPath: "src/styles/generated/",
      files: [
        {
          destination: "tailwind-theme.css",
          format: "css/tailwind-v4",
        },
      ],
    },
  },
};

export default config;
