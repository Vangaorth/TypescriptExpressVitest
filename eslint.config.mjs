import globals from "globals"
import pluginJs from "@eslint/js"
import tseslint from "typescript-eslint"

export default [
  { files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"] },
  {
    languageOptions: {
      globals: { ...globals.commonjs, ...globals.browser, ...globals.vitest }
    }
  },
  { ignores: ["dist/*"] },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended
]
