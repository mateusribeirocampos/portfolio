"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { getThemeToggleState } from "@/lib/theme-toggle-label";
import { BiWorld } from "react-icons/bi";
import { useTranslation } from "react-i18next";
import { DecoderGlyphLetter } from "@/components/decoderLetter/DecoderGlyphLetter";
import { glyphsM, glyphsR, glyphsC } from "@/components/decoderLetter/glyphs";
import { INDEXABLE_CLEAN_PATHS, isPtBrPathname, stripPtBrPrefix, withPtBrPrefix } from "@/lib/locale-paths";

const LANGUAGES = [
  { locale: 'en', name: 'English', flag: '🇺🇸' },
  { locale: 'pt-BR', name: 'Português', flag: '🇧🇷' },
] as const;

function LanguageMenu({
  label,
  currentLocale,
  onSelect,
}: {
  label: string;
  currentLocale: string;
  onSelect: (locale: string) => void;
}) {
  return (
    // Not modal: the page keeps scrolling and the sticky bar does not shift.
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-11 w-11" title={label} aria-label={label}>
          <BiWorld className="h-5 w-5" aria-hidden="true" />
          <span className="ml-1 text-xs" aria-hidden="true">
            {currentLocale === 'pt-BR' ? '🇧🇷' : '🇺🇸'}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-36">
        {LANGUAGES.map((language) => (
          <DropdownMenuItem
            key={language.locale}
            onSelect={() => onSelect(language.locale)}
            aria-current={currentLocale === language.locale ? 'true' : undefined}
            className={cn('min-h-[44px] cursor-pointer px-3', currentLocale === language.locale && 'bg-accent/50')}
          >
            <span className="mr-2 font-bold" aria-hidden="true">
              {language.flag}
            </span>
            <span lang={language.locale}>{language.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const pathname = usePathname();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { t, i18n } = useTranslation('common');

  const currentLocale = i18n.language || 'en';
  const themeToggle = getThemeToggleState({
    locale: currentLocale,
    mounted: hasMounted,
    resolvedTheme,
    theme,
  });
  const uiLabels = currentLocale === 'pt-BR'
    ? {
        nav: 'Navegação principal',
        language: 'Alterar idioma',
        theme: themeToggle.label,
        openMenu: 'Abrir menu de navegação',
        closeMenu: 'Fechar menu de navegação',
      }
    : {
        nav: 'Primary navigation',
        language: 'Change language',
        theme: themeToggle.label,
        openMenu: 'Open navigation menu',
        closeMenu: 'Close navigation menu',
      };

  // Keep internal links inside the /pt-BR URL variant when browsing it, so
  // crawlers and users stay on the same language version.
  const onPtBrPath = isPtBrPathname(pathname);
  const localizePath = (href: string) => (onPtBrPath ? withPtBrPrefix(href) : href);

  const navItems = [
    { href: localizePath('/'), label: t("navigation.home") },
    { href: localizePath('/projects'), label: t("navigation.projects") },
    { href: localizePath('/about'), label: t("navigation.about") },
    { href: localizePath('/blog'), label: t("navigation.blog") },
    { href: localizePath('/contact'), label: t("navigation.contact") },
  ];

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Handle language change: persist the cookie and move to the URL variant
  // of the target language (/about <-> /pt-BR/about)
  const handleLanguageChange = (locale: string) => {
    // Set the cookie to persist the language selection
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`;

    // Change the language immediately in i18next
    i18n.changeLanguage(locale);

    const cleanPath = stripPtBrPrefix(pathname);
    const hasPtBrRoute = INDEXABLE_CLEAN_PATHS.includes(cleanPath);
    const targetPath =
      locale === 'pt-BR' && hasPtBrRoute ? withPtBrPrefix(cleanPath) : cleanPath;

    if (targetPath === pathname) {
      // Same URL for both languages (e.g. /admin): just re-render
      window.location.reload();
    } else {
      window.location.assign(targetPath);
    }
  };

  return (
    <nav
      aria-label={uiLabels.nav}
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container flex h-16 items-center justify-between">
        <Link
          href={localizePath('/')}
          aria-label="MRC, Backend Developer"
          className="font-bold text-xl ml-4 md:ml-6 lg:ml-8"
        >
          <span aria-hidden="true">
            <DecoderGlyphLetter glyphs={glyphsM} className="decoder-m-glyph" />
            <DecoderGlyphLetter glyphs={glyphsR} className="decoder-m-glyph" />
            <DecoderGlyphLetter glyphs={glyphsC} className="decoder-m-glyph" />
            | Backend Developer
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === item.href
                  ? "text-foreground"
                  : "text-foreground/60"
              )}
            >
              {item.label}
            </Link>
          ))}

          <LanguageMenu label={uiLabels.language} currentLocale={currentLocale} onSelect={handleLanguageChange} />
          <Button
            variant="ghost"
            size="icon"
            className="h-11 w-11"
            onClick={() => setTheme(themeToggle.nextTheme)}
            aria-label={uiLabels.theme}
            title={uiLabels.theme}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-2">
          <LanguageMenu label={uiLabels.language} currentLocale={currentLocale} onSelect={handleLanguageChange} />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            className="mr-2 h-11 w-11"
            aria-controls="mobile-navigation-menu"
            aria-expanded={isOpen}
            aria-label={isOpen ? uiLabels.closeMenu : uiLabels.openMenu}
            title={isOpen ? uiLabels.closeMenu : uiLabels.openMenu}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-11 w-11"
            onClick={() => setTheme(themeToggle.nextTheme)}
            aria-label={uiLabels.theme}
            title={uiLabels.theme}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-navigation-menu" className="md:hidden">
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-[44px] items-center px-3 rounded-md text-base font-medium",
                  pathname === item.href
                    ? "bg-primary/10 text-foreground"
                    : "text-foreground/60 hover:bg-primary/10"
                )}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
