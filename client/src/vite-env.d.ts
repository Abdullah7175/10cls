/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GA_MEASUREMENT_ID?: string;
}

// Ensures `import.meta.env` is typed even if editor diagnostics are stale.
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
