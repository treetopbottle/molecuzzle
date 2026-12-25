// The entry point: the only file that uses the browser's globals. Makes the
// dependencies and starts the app.
import { startApp, type Navigation } from "./app.ts";
import { COLLECTIONS, createGame, ELEMENTS } from "./puzzle/api.ts";
import { createGlobalProgressStore } from "./storage/api.ts";
import { createUi } from "./ui/api.ts";

// The Elements of the key, in its order: each with the number of Bonds it needs.
const KEY = (["C", "N", "O", "S"] as const).map(symbol => ({ symbol, valence: ELEMENTS[symbol].valence }));

// popstate comes with Back, Forward and an address typed by hand, and not with pushState or replaceState.
const navigation: Navigation = {
  get address() { return location.hash; },
  get before() { return (history.state as { before?: string } | null)?.before ?? null; }, // kept with its entry, also after a reload
  back() { history.back(); },
  add(address) { history.pushState({ before: location.hash }, "", address); },
  replace(address) { history.replaceState(null, "", address); },
  onChange(listener) { window.addEventListener("popstate", listener); },
};
const wideScreen = window.matchMedia("(min-width: 821px)"); // the same limit as in style.css
const wide = {
  get matches() { return wideScreen.matches; },
  onChange(listener: () => void) { wideScreen.addEventListener("change", listener); },
};
history.scrollRestoration = "manual"; // each page shows from its top (Page.05)

let storage: Storage | undefined;
try { storage = window.localStorage; } catch { /* blocked: play without saving */ }
startApp({ collections: COLLECTIONS, createGame, store: createGlobalProgressStore(storage), navigation, createUi: handlers => createUi(document, handlers, { elements: KEY, wide }) });
