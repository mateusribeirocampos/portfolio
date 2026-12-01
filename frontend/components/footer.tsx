'use client';

import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { isPtBrPathname, withPtBrPrefix } from "@/lib/locale-paths";

export function Footer() {
  const { t } = useTranslation('footer');
  const pathname = usePathname();

  // Same rule as the navigation: stay inside /pt-BR while browsing it.
  const onPtBrPath = isPtBrPathname(pathname);
  const localizePath = (href: string) => (onPtBrPath ? withPtBrPrefix(href) : href);

  return (
    <footer className="border-t bg-background border-border">
      <div className="container flex justify-center mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">

          <div className="space-y-4 space-x-2 text-center md:text-left">
            <h3 className="text-lg font-semibold">Portfolio</h3>
            <p className="text-xs text-foreground/60">© 2026 Mateus R Campos | {t("footer.rights")}</p>
          </div>

          <div className="space-y-4 space-x-2 text-center md:text-left">
            <h3 className="text-lg font-semibold">{t("footer.QuickLinks")}</h3>
            <div className="flex flex-col space-y-2">
              <Link className="text-sm text-foreground/60 hover:text-foreground" href={localizePath("/about")}>{t("footer.About")}</Link>
              <Link className="text-sm text-foreground/60 hover:text-foreground" href={localizePath("/contact")}>{t("footer.Contact")}</Link>
              <Link className="text-sm text-foreground/60 hover:text-foreground" href={localizePath("/projects")}>{t("footer.Projects")}</Link>
            </div>
          </div>

          <div className="space-y-4 space-x-2 text-center md:text-left">
            <h3 className="text-lg font-semibold">{t("footer.Contact")}</h3>
            <div className="flex gap-4 justify-center md:justify-start">
              <Link
                href="https://github.com/mateusribeirocampos"
                target="_blank"
                className="text-muted-foreground hover:text-foreground"
                aria-label={t("footer.githubLabel")}
              >
                <FaGithub className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/mateus-ribeiro-de-campos-6a135331/"
                target="_blank"
                className="text-muted-foreground hover:text-foreground"
                aria-label={t("footer.linkedinLabel")}
              >
                <FaLinkedin className="h-5 w-5" />
              </Link>
              <Link
                href="mailto:matcamp1981@gmail.com"
                className="text-muted-foreground hover:text-foreground"
                aria-label={t("footer.emailLabel")}
              >
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}