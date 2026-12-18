export interface Widget {
  wmId: number;
  wmType: string;
  wmTitle: string;
  wmWants: "show" | "hide";
  wmZorder: number | "exclusive" | null;
  wmFlags: Array<WellKnownFlag | string>;
}

export interface WidgetSpec {
  type: string;
  instances: "single" | "multi";
  trNameKey?: string;
  initInstance?: () => Widget;
  defaultInstances?: () => Widget[];
}

export type WellKnownFlag =
  | "uninitialized"
  | "menu::skip"
  | "has-browser"
  | "invisible-on-blur"
  | "hide-on-blur"
  | "hide-on-focus"
  | "ignore-ui-visibility";

export interface Anchor {
  pos: string;
  x: number;
  y: number;
}

export interface WidgetMenu extends Widget {
  anchor: Anchor;
  alwaysShow: boolean;
}

export interface PriceCheckWidget extends Widget {
  hotkey: string | null;
  hotkeyHold: string;
  hotkeyLocked: string | null;
  showSeller: false | "account" | "ign";
  searchStatRange: number;
  showRateLimitState: boolean;
  apiLatencySeconds: number;
  collapseListings: "api" | "app";
  smartInitialSearch: boolean;
  lockedInitialSearch: boolean;
  // OmaExiled: EE2 searches when the mouse moves from the filters onto the
  // Search button; off here so only a click searches
  searchOnHover: boolean;
  activateStockFilter: boolean;
  showCursor: boolean;
  builtinBrowser: boolean;
  defaultAllSelected: boolean;
  itemHoverTooltip: "off" | "keybind" | "always";
  alwaysShowTier: boolean;
  coreCurrency: "exalted" | "chaos";
  currencyVolume: "none" | "value" | "item" | "both";
  defaultCurrency: string | null;
  listingType: "online" | "any" | "available" | "securable" | "onlineleague";
  initialDelay: number;
  savedAugments: {
    [key: string]: Array<string | null>;
  };
  showItemCheck: boolean;
}

// Not ported; config migrations still use the type.
export interface ImageStripWidget extends Widget {
  anchor: Anchor;
  images: Array<{
    id: number;
    url: string;
  }>;
}
