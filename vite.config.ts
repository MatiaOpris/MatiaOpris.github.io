import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

// Vite config — https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const isDev = mode === "development";

  return {
    base: isDev ? "/" : "/PersonalWebsite/",
    build: {
      sourcemap: isDev ? "inline" : false,
      minify: !isDev,
    },
    plugins: [react(), tailwindcss(), securityMeta()],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
    server: {
      host: "0.0.0.0",
      port: parseInt(process.env.PORT || "8443"),
      strictPort: true,
    },
    preview: {
      host: "0.0.0.0",
      port: parseInt(process.env.PORT || "8443"),
    },
  };
});

/**
 * Production-only security meta tags. GitHub Pages cannot set HTTP headers, so the Content-Security-Policy
 * is delivered through a <meta> tag. Skipped in dev because Vite HMR needs inline scripts and websockets.
 * Allowed origins: Google Fonts (CSS + font files) and the Web3Forms API used by the idea box.
 */
function securityMeta(): Plugin {
  const csp = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data:",
    "connect-src 'self' https://api.web3forms.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://api.web3forms.com",
    "frame-src 'none'",
  ].join("; ");

  return {
    name: "security-meta",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler() {
        return [
          {
            tag: "meta",
            attrs: { "http-equiv": "Content-Security-Policy", content: csp },
            injectTo: "head-prepend",
          },
          {
            tag: "meta",
            attrs: { name: "referrer", content: "strict-origin-when-cross-origin" },
            injectTo: "head-prepend",
          },
        ];
      },
    },
  };
}
