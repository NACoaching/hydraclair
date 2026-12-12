import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  {
    ignores: ["out/**", ".next/**", "node_modules/**", "scripts/**"],
  },
];

export default eslintConfig;
