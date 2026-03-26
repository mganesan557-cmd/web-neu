/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CHAT_PROVIDER?: string;
  readonly VITE_CHAT_API_BASE_URL?: string;
  readonly VITE_CHAT_MODEL?: string;
  readonly VITE_CHAT_API_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
