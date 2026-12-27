import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "55f31cd4006dfb193ba5b8bcd771b500",
  worker: defineWorker({
    name: "portfolio",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-26",
    placement: {
      mode: "smart",
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: [
        "/*",
        "!/_next/static/*",
        "!/*/_next/static/*",
        "!/images/*",
        "!/recommendations/*",
        "!/opengraph-image.png",
        "!/favicon.ico",
        "!/favicon-48x48.png",
        "!/favicon-96x96.png",
        "!/icon-192.png",
        "!/icon-512.png",
        "!/apple-touch-icon.png",
        "!/site.webmanifest",
      ],
    },
    env: {
      ASSETS: bindings.assets(),
      VINEXT_KV_CACHE: bindings.kv({ id: "0ec2b0a6eb1f47859d2822912222166b" }),
      NEXT_PUBLIC_SITE_URL: bindings.text("https://portfolio.euchawin.workers.dev"),
      NEXT_PUBLIC_SITE_NAME: bindings.text("Chawin Phaikeaw"),
      NEXT_PUBLIC_ORIGOFORM_URL: bindings.text("https://origoform.com"),
      NEXT_PUBLIC_SUPABASE_URL: bindings.text("https://brnxzdmkwmxpxdloihiq.supabase.co"),
      NEXT_PUBLIC_SUPABASE_ANON_KEY: bindings.text("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJybnh6ZG1rd214cHhkbG9paGlxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2MzgwMzYsImV4cCI6MjA5NjIxNDAzNn0.2h5cXbXLPG3upBcuyV7utWmL8hz7PsfWrw5tRK_AxDk"),
    },
  }),
});
