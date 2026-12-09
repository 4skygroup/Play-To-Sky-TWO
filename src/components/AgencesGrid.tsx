import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

// 09/12/2026 : section "Nos agences" (modèle : grand arc en dégradé + cartes sombres, logo seul).
// Logos détourés (fond retiré) dans /public/logos-agences, à partir des visuels /public/carousel.
// Les agences en "Coming soon" (Sky To Be Media, Play To Sky Production) ne sont pas affichées.
type Agence = { key: string; name: string; logo: string; href: string };

const agences: Agence[] = [
  { key: "visuance", name: "Visuance", logo: "/logos-agences/visuance.webp", href: "https://www.visuanceagency.com/" },
  { key: "pulse-x", name: "Pulse X", logo: "/logos-agences/pulseX.webp", href: "https://www.pulsexagency.com/" },
  { key: "seofy", name: "Seofy", logo: "/logos-agences/seofy.webp", href: "https://www.seofyagency.com/" },
  { key: "snackly", name: "Snackly", logo: "/logos-agences/snackly.webp", href: "https://snacklyagency.com/" },
  { key: "cybersky", name: "CyberSky", logo: "/logos-agences/cybersky.webp", href: "https://www.cyberskyagency.com/" },
  { key: "drox360", name: "Drox 360", logo: "/logos-agences/drox.webp", href: "https://www.drox360.com/" },
  { key: "pulse-x-management", name: "Pulse X Management", logo: "/logos-agences/pulseXManagement.webp", href: "https://www.pulsexmanagement.com/" },
];

const carte =
  "group relative flex w-full flex-col items-center justify-center rounded-2xl border border-[#26262c] bg-[#111114] px-6 py-8 text-center transition-colors hover:border-[#4b4b55] sm:w-[330px]";

export default function AgencesGrid() {
  const { t } = useTranslation();

  return (
    <section className="bg-[#0b0b0e] px-4 pb-20">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-t-[48px]">
        {/* Arc en dégradé (orange -> rose -> bleu -> noir) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[420px]"
          style={{
            background:
              "radial-gradient(130% 100% at 50% 100%, #0b0b0e 38%, #2b3fd1 58%, #f0306a 76%, #f26b2a 92%)",
          }}
        />
        <div className="relative z-10 px-4 pt-24 pb-10 md:pt-28">
          <h2 className="font-glacial text-center text-t3 font-normal text-white md:text-h5">
            {t("home.titles.agency")}
          </h2>
        </div>

        <div className="relative z-10 mx-auto flex max-w-[1040px] flex-wrap justify-center gap-4 px-2">
          {agences.map((a) => (
            <a key={a.key} href={a.href} className={carte}>
              <span className="absolute top-4 right-4 text-sm text-[#8a8a94] transition-colors group-hover:text-white">↗</span>
              <img src={a.logo} alt={a.name} loading="lazy" className="mb-4 h-12 w-auto max-w-[200px] object-contain" />
              <span className="text-sm leading-relaxed text-[#a9a9b3]">{t(`carousel.descriptions.${a.key}`)}</span>
            </a>
          ))}

          <div className={`${carte} border-dashed`}>
            <span className="mb-2 font-semibold text-white">{t("agencesGrid.orienter.titre")}</span>
            <span className="mb-4 text-sm text-[#a9a9b3]">{t("agencesGrid.orienter.texte")}</span>
            <Link
              to="/contact"
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0b0b1a] transition-opacity hover:opacity-85"
            >
              {t("agencesGrid.orienter.bouton")} ↘
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
