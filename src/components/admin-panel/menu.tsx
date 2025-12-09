'use client';

import Link from 'next/link';
import { Ellipsis, LogOut } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';
import { getMenuList } from '@/lib/menu-list';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CollapseMenuButton } from '@/components/admin-panel/collapse-menu-button';
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip';
import { signOut } from '@/auth';

interface MenuProps {
  isOpen: boolean | undefined;
}

export function Menu({ isOpen }: MenuProps) {
  const pathname = usePathname();
  const menuList = getMenuList(pathname);

  return (
    // 1. Đặt TooltipProvider RA NGOÀI CÙNG
      <div className="flex flex-col h-full w-full min-h-0">
        <ScrollArea className="flex-1 w-full overflow-hidden [&>div>div[style]]:block! px-0 md:px-2">
          <nav className="mt-8 w-full">
            <ul className="flex flex-col items-start space-y-1 px-2 md:px-0">
              {menuList.map(({ groupLabel, menus }, index) => (
                <li className={cn('w-full', groupLabel ? 'pt-5' : '')} key={index}>
                  {/* Logic hiển thị Group Label */}
                  {(isOpen && groupLabel) || isOpen === undefined ? (
                    <p className="text-sm font-medium text-muted-foreground px-4 pb-2 max-w-[248px] truncate">
                      {groupLabel}
                    </p>
                  ) : !isOpen && isOpen !== undefined && groupLabel ? (
                    // Đã có TooltipProvider ở ngoài cùng, ở đây chỉ cần Tooltip
                    <Tooltip delayDuration={100}>
                      <TooltipTrigger className="w-full">
                        <div className="w-full flex justify-center items-center">
                          <Ellipsis className="h-5 w-5" />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="right">
                        <p>{groupLabel}</p>
                      </TooltipContent>
                    </Tooltip>
                  ) : (
                    <p className="pb-2"></p>
                  )}

                  {/* Logic hiển thị Menus */}
                  {menus.map(({ href, label, icon: Icon, active, submenus }, menuIndex) =>
                    !submenus || submenus.length === 0 ? (
                      <div className="w-full" key={`${index}-${menuIndex}`}>
                        {/* 2. XÓA TooltipProvider ở đây, chỉ giữ lại Tooltip */}
                        <Tooltip delayDuration={100}>
                          <TooltipTrigger asChild>
                            <Button
                              variant={
                                (active === undefined && pathname.startsWith(href)) || active ? 'secondary' : 'ghost'
                              }
                              className="w-full justify-start h-10 mb-1"
                              asChild
                            >
                              <Link href={href}>
                                <span className={cn(isOpen === false ? '' : 'mr-4')}>
                                  <Icon size={18} />
                                </span>
                                <p
                                  className={cn(
                                    'max-w-[200px] truncate',
                                    isOpen === false ? '-translate-x-96 opacity-0' : 'translate-x-0 opacity-100'
                                  )}
                                >
                                  {label}
                                </p>
                              </Link>
                            </Button>
                          </TooltipTrigger>
                          {isOpen === false && <TooltipContent side="right">{label}</TooltipContent>}
                        </Tooltip>
                      </div>
                    ) : (
                      <div className="w-full" key={`${index}-${menuIndex}-submenu`}>
                        <CollapseMenuButton
                          icon={Icon}
                          label={label}
                          active={active === undefined ? pathname.startsWith(href) : active}
                          submenus={submenus}
                          isOpen={isOpen}
                        />
                      </div>
                    )
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </ScrollArea>

        <div className="p-3 border-t border-border dark:border-zinc-700">
          {/* 3. XÓA TooltipProvider ở đây luôn */}
          <Tooltip delayDuration={100}>
            <TooltipTrigger asChild>
              <Button
                onClick={() => {
                  // alert('Sign out clicked!');
                  signOut();
                  
                }}
                variant="outline"
                className="w-full justify-center h-10"
              >
                <span className={cn(isOpen === false ? '' : 'mr-4')}>
                  <LogOut size={18} />
                </span>
                <p className={cn('whitespace-nowrap', isOpen === false ? 'opacity-0 hidden' : 'opacity-100')}>
                  Sign out
                </p>
              </Button>
            </TooltipTrigger>
            {isOpen === false && <TooltipContent side="right">Sign out</TooltipContent>}
          </Tooltip>
        </div>
      </div>
  );
}
