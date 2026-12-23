import localFont from "next/font/local";

// The two faces of the restaurant's printed menu, self-hosted (no request to Google at runtime).
// Every file is cut down to the characters and weights used here (Latin-1 and typographic signs; modern Arabic).
// DM Serif Display had no narrow no-break space (U+202F): one was added, so prices read "5,50 €" and not "5,50€".
// The two faces of the first screen are preloaded. The italic is a family of its own only so that it is not.
export const display = localFont({
  src: "../fonts/dm-serif-display-latin.woff2",
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const displayItalic = localFont({
  src: "../fonts/dm-serif-display-latin-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-dm-serif-italic",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

// Josefin Sans sits high in its box: these metrics centre its capitals, so labels line up in buttons and pills.
export const sans = localFont({
  src: "../fonts/josefin-sans-latin.woff2",
  weight: "400 600",
  variable: "--font-josefin",
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [
    { prop: "ascent-override", value: "90%" },
    { prop: "descent-override", value: "20%" },
    { prop: "line-gap-override", value: "0%" },
  ],
});

// Arabic faces: the unicode-range means browsers only fetch them when Arabic text is on screen (the loader wants
// literals, so it is written twice).
export const arabicDisplay = localFont({
  src: [
    { path: "../fonts/amiri-arabic-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/amiri-arabic-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-amiri",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+060C, U+061B, U+061F, U+0621-063A, U+0640-0655, U+0660-066C, U+0670-0671, U+067E, U+0686, U+0698, U+06A4, U+06A9, U+06AF, U+06CC",
    },
  ],
});

export const arabicSans = localFont({
  src: "../fonts/noto-sans-arabic.woff2",
  weight: "400 600",
  variable: "--font-noto-arabic",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+060C, U+061B, U+061F, U+0621-063A, U+0640-0655, U+0660-066C, U+0670-0671, U+067E, U+0686, U+0698, U+06A4, U+06A9, U+06AF, U+06CC",
    },
  ],
});

export const fontVariables = [
  display.variable,
  displayItalic.variable,
  sans.variable,
  arabicDisplay.variable,
  arabicSans.variable,
].join(" ");
