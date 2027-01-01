import { Github } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { CommandPalette } from '@/components/layout/command-palette';
import { LanguageSwitcher } from '@/components/layout/language-switcher';
import { ThemeSwitch } from '@/components/layout/theme-switch';
import { Button } from '@/components/ui/button';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';

export default function AppLayout({ children }: React.PropsWithChildren) {
  const t = useTranslations('common');

  return (
    <SidebarProvider>
      <AppSidebar />
      {/* SidebarInset renders the page's <main>. */}
      <SidebarInset className="min-w-0">
        <header className="bg-background sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <CommandPalette />
          <div className="ml-auto flex items-center gap-1">
            <ThemeSwitch />
            <LanguageSwitcher />
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://github.com/honkinglin/toolkit"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('sourceCode')}
                title={t('sourceCode')}
              >
                <Github className="size-4" />
              </a>
            </Button>
          </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
