import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

// 09/12/2026 : grille de toutes les agences (remplace le carrousel qui n'en montrait que 3).
// Les agences en "Coming soon" (Sky To Be Media, Play To Sky Production) ne sont pas affichées.
type Agence = {
  key: string;
  name: string;
  src: string;
  bg: string;
  href: string;
};

const agences: Agence[] = [
  { key: "visuance", name: "Visuance", src: "/carousel/visuance.webp", bg: "#ffffff", href: "https://www.visuanceagency.com/" },
  { key: "pulse-x", name: "Pulse X", src: "/carousel/pulseX.webp", bg: "#000000", href: "https://www.pulsexagency.com/" },
  { key: "seofy", name: "Seofy", src: "/carousel/seofy.webp", bg: "#11676A", href: "https://www.seofyagency.com/" },
  { key: "snackly", name: "Snackly", src: "/carousel/snackly.webp", bg: "#7209B7", href: "https://snacklyagency.com/" },
  { key: "cybersky", name: "CyberSky", src: "/carousel/cybersky.webp", bg: "#000000", href: "https://www.cyberskyagency.com/" },
  { key: "drox360", name: "Drox 360", src: "/carousel/drox.webp", bg: "#000000", href: "https://www.drox360.com/" },
  { key: "pulse-x-management", name: "Pulse X Management", src: "/carousel/pulseXManagement.webp", bg: "#EF5A98", href: "https://www.pulsexmanagement.com/" },
];

export default function AgencesGrid() {
  const { t } = useTranslation();

  return (
    <section className="bg-black px-6 pt-6 pb-16">
      <div className="mx-auto grid max-w-[760px] grid-cols-2 gap-4 md:grid-cols-4">
        {agences.map((a) => (
          <a
            key={a.key}
            href={a.href}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#2a2f5a] bg-[#0d0f1f] text-white transition-colors hover:border-[#7f8cff]"
          >
            <div className="aspect-square w-full" style={{ backgroundColor: a.bg }}>
              <img
                src={a.src}
                alt={a.name}
                className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
                loading="lazy"
              />
            </div>
            <div className="flex flex-1 flex-col px-4 pt-3 pb-4">
              <span className="mb-1 font-semibold">{a.name}</span>
              <span className="text-sm leading-snug text-[#c9cde8]">{t(`agencesGrid.promesses.${a.key}`)}</span>
              <span className="mt-auto pt-3 text-xs text-[#7f8cff]">{t("agencesGrid.voir")} ↗</span>
            </div>
          </a>
        ))}

        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#3b4280] p-5 text-center text-white">
          <span className="mb-2 font-semibold">{t("agencesGrid.orienter.titre")}</span>
          <span className="mb-4 text-sm text-[#c9cde8]">{t("agencesGrid.orienter.texte")}</span>
          <Link
            to="/contact"
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0b0b1a] transition-opacity hover:opacity-85"
          >
            {t("agencesGrid.orienter.bouton")} ↘
          </Link>
        </div>
      </div>
    </section>
  );
}
