declare namespace App {
  interface Locals {
    /** Set by `Layout.astro`, read by every component inside it. */
    lang: import("~/lib/i18n").Lang;
    counter: number;
  }
}
