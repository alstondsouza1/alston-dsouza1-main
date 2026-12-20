import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [{ ignores: [".next/**"] }, ...nextVitals];

export default eslintConfig;
