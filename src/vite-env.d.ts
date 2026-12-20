/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_STORE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
