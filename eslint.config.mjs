import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  {
    ignores: [".next/**", "node_modules/**", "out/**", "scratch/**", ".playwright-mcp/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
