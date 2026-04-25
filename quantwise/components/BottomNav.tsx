"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Home,
  Wallet,
  PiggyBank,
  GraduationCap,
  User,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Budget", href: "/budget", icon: Wallet },
  { label: "Save", href: "/save", icon: PiggyBank },
  { label: "Learn", href: "/learn", icon: GraduationCap },
  { label: "Profile", href: "/profile", icon: User },
] as const;

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      id="bottom-nav"
      className="fixed bottom-0 inset-x-0 z-50 bg-[#1A1F36]/60 backdrop-blur-xl border-t border-white/10"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <ul className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;

          return (
            <li key={href}>
              <Link
                href={href}
                id={`nav-${label.toLowerCase()}`}
                className={`
                  flex flex-col items-center justify-center gap-0.5
                  w-14 py-1.5 rounded-xl
                  transition-all duration-200 ease-out
                  ${
                    isActive
                      ? "text-neon-pink scale-105"
                      : "text-white/50 hover:text-white/80 active:scale-95"
                  }
                `}
              >
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  className="transition-all duration-200"
                />
                <span className="text-[10px] font-medium leading-none tracking-wide">
                  {label}
                </span>

                {/* Active indicator dot */}
                {isActive && (
                  <span className="absolute -bottom-0.5 h-0.5 w-6 rounded-full bg-neon-pink shadow-[0_0_8px_rgba(255,46,147,0.6)]" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
