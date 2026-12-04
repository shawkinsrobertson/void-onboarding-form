import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "NAME_PARSER_");
  if (env.NAME_PARSER_API_KEY) {
    process.env.NAME_PARSER_API_KEY ??= env.NAME_PARSER_API_KEY;
  }

  return {
    plugins: [tailwindcss(), reactRouter()],
    resolve: {
      tsconfigPaths: true,
    },
  };
});
