/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_MAPS_API_KEY: string
  readonly VITE_CAMPUS_LAT: string
  readonly VITE_CAMPUS_LNG: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
