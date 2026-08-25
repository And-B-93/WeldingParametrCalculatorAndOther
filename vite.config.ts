import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

// https://vite.dev/config/
export default defineConfig({
  base: "https://and-b-93.github.io/WeldingParametrCalculatorAndOther/",
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
});
