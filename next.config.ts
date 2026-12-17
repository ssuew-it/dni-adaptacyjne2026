import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { PODSTRONY_WYDARZENIA, WYDARZENIE_ZAKONCZONE } from "./src/lib/zakonczenie";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pliki z public/ domyślnie mają max-age=0 - przeglądarka przy każdym wyświetleniu
  // pyta CDN o każde zdjęcie (304 też liczy się jako żądanie). Rok w cache przeglądarki;
  // podmiana zdjęcia = nowa nazwa pliku, inaczej odwiedzający zobaczą stare.
  async headers() {
    const rok = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/images/:path*", headers: rok },
      { source: "/docs/:path*", headers: rok },
      { source: "/og-image.png", headers: rok },
    ];
  },
  // Po wydarzeniu podstrony prowadzą na podsumowanie (307 - da się wycofać).
  // Języki jak w src/i18n/routing.ts.
  async redirects() {
    if (!WYDARZENIE_ZAKONCZONE) return [];
    return [
      {
        source: `/:locale(pl|en|uk)/:path(${PODSTRONY_WYDARZENIA.join("|")})`,
        destination: "/:locale",
        permanent: false,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
