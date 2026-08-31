// Next.js 16 ships a native ESLint flat config, so no FlatCompat shim is needed.
import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...coreWebVitals,
  ...typescript,
  {
    ignores: [".next/**", "dist/**", ".wrangler/**", ".npm-cache/**", "node_modules/**", "out/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
