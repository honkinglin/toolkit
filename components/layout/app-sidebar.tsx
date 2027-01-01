'use client';

import { useState } from 'react';
import { ChevronRight, Heart, type LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Logo } from '@/components/layout/logo';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import { useFavorites } from '@/contexts/favorites-context';
import { Link, usePathname } from '@/i18n/navigation';
import { categories, getTool, getToolsByCategory, type Tool } from '@/lib/tools';

interface NavGroupProps {
  title: string;
  icon: LucideIcon;
  tools: Tool[];
  activeId?: string;
  defaultOpen: boolean;
}

function NavGroup({ title, icon: GroupIcon, tools, activeId, defaultOpen }: NavGroupProps) {
  const t = useTranslations('home.tools');
  const { setOpenMobile } = useSidebar();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <SidebarGroup className="py-0.5">
        <SidebarGroupLabel
          asChild
          className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm"
        >
          <CollapsibleTrigger className="group/trigger gap-2">
            <GroupIcon aria-hidden />
            {title}
            <ChevronRight
              aria-hidden
              className="ml-auto transition-transform group-data-[state=open]/trigger:rotate-90"
            />
          </CollapsibleTrigger>
        </SidebarGroupLabel>
        <CollapsibleContent>
          <SidebarGroupContent>
            <SidebarMenu className="ml-4 w-auto border-l pl-2">
              {tools.map((tool) => (
                <SidebarMenuItem key={tool.id}>
                  <SidebarMenuButton
                    asChild
                    size="sm"
                    isActive={tool.id === activeId}
                    className="text-sm"
                  >
                    <Link
                      href={`/${tool.id}`}
                      aria-current={tool.id === activeId ? 'page' : undefined}
                      onClick={() => setOpenMobile(false)}
                    >
                      <span>{t(`${tool.id}.title`)}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  );
}

export function AppSidebar() {
  const t = useTranslations('home');
  const { favorites } = useFavorites();
  const { setOpenMobile } = useSidebar();
  const activeTool = getTool(usePathname().slice(1));

  return (
    <Sidebar>
      <SidebarHeader className="h-14 justify-center border-b px-4">
        <Link
          href="/"
          onClick={() => setOpenMobile(false)}
          className="flex w-fit items-center gap-2"
        >
          <Logo width={24} height={24} />
          <span className="font-semibold">Toolkit</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="gap-0 py-2">
        {favorites.length > 0 && (
          <NavGroup
            title={t('favorites')}
            icon={Heart}
            tools={favorites.flatMap((id) => getTool(id) ?? [])}
            activeId={activeTool?.id}
            defaultOpen
          />
        )}
        {categories.map(({ id, icon }) => {
          const isActive = activeTool?.category === id;
          return (
            <NavGroup
              // Remounting when the group becomes active opens it after navigating by search.
              key={`${id}-${isActive}`}
              title={t(`categories.${id}`)}
              icon={icon}
              tools={getToolsByCategory(id)}
              activeId={activeTool?.id}
              defaultOpen={isActive}
            />
          );
        })}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
