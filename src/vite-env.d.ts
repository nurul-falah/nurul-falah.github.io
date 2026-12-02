/// <reference types="vite/client" />

declare const __APP_VERSION__: string;
declare const __COMMIT_HASH__: string;

interface Window {
  /** Set by GoatCounter's count.js once it loads. Missing when the script is blocked. */
  goatcounter?: {
    count: (vars?: {
      path?: string;
      title?: string;
      referrer?: string;
      event?: boolean;
    }) => void;
  };
}

