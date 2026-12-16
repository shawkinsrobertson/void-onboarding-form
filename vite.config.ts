import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";
import netlifyReactRouter from "@netlify/vite-plugin-react-router";


export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ["NAME_PARSER_API_KEY", "RESEND_API_KEY", "RESEND_FROM_EMAIL"]);
  if (env.NAME_PARSER_API_KEY) {
    process.env.NAME_PARSER_API_KEY ??= env.NAME_PARSER_API_KEY;
  }
  if (env.RESEND_API_KEY) {
    process.env.RESEND_API_KEY ??= env.RESEND_API_KEY;
  }
  if (env.RESEND_FROM_EMAIL) {
    process.env.RESEND_FROM_EMAIL ??= env.RESEND_FROM_EMAIL;
  }

  return {
    plugins: [tailwindcss(), reactRouter(), netlifyReactRouter()],
    resolve: {
      tsconfigPaths: true,
    },
  };
});

