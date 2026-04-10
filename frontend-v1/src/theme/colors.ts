export type ThemeMode = "light" | "dark";

const baseColors = {
  whiteText: "rgba(247, 243, 236, 0.85)",
  blackText: "rgba(36, 36, 36, 0.85)",
  whiteTextSecondary: "rgba(247, 243, 236, 0.75)",
  blackTextSecondary: "rgba(36, 36, 36, 0.75)",
  whiteTextHover: "rgba(247, 243, 236, 0.95)",
  blackTextHover: "rgba(36, 36, 36, 0.95)",
  steel: "#4682B4",
  cranberry: "#980D1B",
  steelHover: "#3B6F9A",
  cranberryHover: "#7A0A15",
  steelOnDark: "#6CA6D9",
  cranberryOnDark: "#C41E3A",
  appBackgroundDark: "#0B1220",
  appBackgroundLight: "#F8FAFC",
  navBarBgDark: "rgba(11, 18, 32, 0.80)",
  navBarBgLight: "rgba(248, 250, 252, 0.85)",
  navBarBorderDark: "rgba(255, 255, 255, 0.12)",
  navBarBorderLight: "rgba(11, 18, 32, 0.12)",
  containerBgDark: "rgba(11, 18, 32, 0.75)",
  containerBgLight: "rgba(248, 250, 252, 0.75)",
  containerBorderDark: "rgba(255, 255, 255, 0.12)",
  containerBorderLight: "rgba(11, 18, 32, 0.12)",
  quoteShadowDark: "rgba(0, 0, 0, 0.45)",
  quoteShadowLight: "rgba(0, 0, 0, 0.12)",
} as const;

export const colorVars = {
  appBackground: "var(--app-background)",
  text: "var(--text-color)",
  heading: "var(--heading-color)",
  link: "var(--link-color)",
  linkHover: "var(--link-hover-color)",
  textSecondary: "var(--text-secondary-color)",
  primary: "var(--primary)",
  primaryHover: "var(--primary-hover)",
  accent: "var(--accent)",
  accentHover: "var(--accent-hover)",
  navBarBg: "var(--nav-bar-bg)",
  navBarBorder: "var(--nav-bar-border)",
  containerBg: "var(--container-bg)",
  containerBorder: "var(--container-border)",
  quoteText: "var(--quote-text-color)",
  quoteShadow: "var(--quote-shadow-color)",
  quoteAuthor: "var(--quote-author-color)",
  whiteText: "var(--white-text-color)",
  blackText: "var(--black-text-color)",
  whiteTextSecondary: "var(--white-text-color-secondary)",
  blackTextSecondary: "var(--black-text-color-secondary)",
} as const;

export type ColorVar = keyof typeof colorVars;

const themeVars = (mode: ThemeMode): Record<string, string> => {
  const isDark = mode === "dark";
  const text = isDark ? baseColors.whiteText : baseColors.blackText;
  const textSecondary = isDark
    ? baseColors.whiteTextSecondary
    : baseColors.blackTextSecondary;
  const primary = isDark ? baseColors.steelOnDark : baseColors.steel;
  const primaryHover = isDark ? baseColors.steel : baseColors.steelHover;
  const accent = isDark ? baseColors.cranberryOnDark : baseColors.cranberry;
  const accentHover = isDark
    ? baseColors.cranberry
    : baseColors.cranberryHover;

  return {
    "--app-background": isDark
      ? baseColors.appBackgroundDark
      : baseColors.appBackgroundLight,
    "--text-color": text,
    "--heading-color": text,
    "--text-secondary-color": textSecondary,
    "--link-color": primary,
    "--link-hover-color": accent,
    "--white-text-color": baseColors.whiteText,
    "--black-text-color": baseColors.blackText,
    "--white-text-color-secondary": baseColors.whiteTextSecondary,
    "--black-text-color-secondary": baseColors.blackTextSecondary,
    "--nav-bar-bg": isDark ? baseColors.navBarBgDark : baseColors.navBarBgLight,
    "--nav-bar-border": isDark
      ? baseColors.navBarBorderDark
      : baseColors.navBarBorderLight,
    "--container-bg": isDark
      ? baseColors.containerBgDark
      : baseColors.containerBgLight,
    "--container-border": isDark
      ? baseColors.containerBorderDark
      : baseColors.containerBorderLight,
    "--quote-text-color": text,
    "--quote-shadow-color": isDark
      ? baseColors.quoteShadowDark
      : baseColors.quoteShadowLight,
    "--quote-author-color": accent,
    "--giig-g-left": text,
    "--giig-i-left": primary,
    "--giig-i-right": primary,
    "--giig-g-right": text,
    "--giig-waves": accent,
    "--primary": primary,
    "--primary-hover": primaryHover,
    "--accent": accent,
    "--accent-hover": accentHover,
  };
};

export function applyThemeColors(mode: ThemeMode): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const vars = themeVars(mode);
  Object.entries(vars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  root.style.colorScheme = mode;
}

export function initThemeColors(): void {
  if (typeof window === "undefined") return;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const applyFromMedia = () =>
    applyThemeColors(media.matches ? "dark" : "light");

  applyFromMedia();

  const handler = () => applyFromMedia();
  if ("addEventListener" in media) {
    media.addEventListener("change", handler);
  } else if ("addListener" in media) {
    // backward compatibility for older browsers - use a cast to avoid TS error
    (media as any).addListener(handler);
  }
}
