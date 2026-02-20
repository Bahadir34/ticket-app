"use client";

import Image from "next/image";
import { FC, useState } from "react";
import logo from "@/assets/logo.webp";
import { navItems } from "@/utils/constanst";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Eye, EyeClosedIcon, HelpCircle, LogOut } from "lucide-react";

const Sidebar: FC = () => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(true);
  const path = usePathname();

  return (
    <div className="flex z-10  relative">
      <aside
        className={`-z-2   bg-zinc-900 border-r border-zinc-600 flex flex-col itemse-center justify-between transition-all duration-300 ${isCollapsed ? "w-16" : "w-64"}`}
      >
        <div
          className={`h-[85px] max-md:h-[81px] z-2 p-6 border-b border-zinc-600 w-full ${isCollapsed ? "px-4" : ""}`}
        >
          <div
            className={`bg-white rounded-full    ${!isCollapsed ? "flex shrink-0 items-center text-4xl gap-4" : ""} `}
          >
            <Image src={logo} alt="logo" width={31} height={31} />
            {!isCollapsed && (
              <h1 className={`text-zinc-900 text-xl font-smooch`}>Rudder</h1>
            )}
          </div>
        </div>

        <nav className="flex justify-center flex-col gap-3">
          {navItems.map((item) => (
            <Link
              href={item.href}
              key={item.label}
              className={`${item.href === path ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25" : " text-gray-300 hover:text-white hover:bg-zinc-600"} flex items-center gap-3 px-3 py-2 rounded-lg transition ${isCollapsed && "justify-center"}`}
            >
              {item.icon}
              {!isCollapsed && (
                <span className="line-clamp-1">{item.label}</span>
              )}
            </Link>
          ))}
        </nav>

        <footer className="p-4 border-t border-zinc-800 space-y-2">
          <button
            className={`flex gap-2 items-center px-3 py-2 rounded-lg transition text-gray-400 hover:text-white hover:bg-zinc-800 w-full ${isCollapsed && "justify-center"}`}
          >
            <HelpCircle className="size-5 shrink-0" />
            {!isCollapsed && <span>Yardım</span>}
          </button>

          <button
            className={`flex gap-2 items-center px-3 py-2 rounded-lg transition text-gray-400 hover:text-red-400/70 hover:bg-red-950/30 w-full ${isCollapsed && "justify-center"}`}
          >
            <LogOut className="size-5 shrink-0" />
            {!isCollapsed && <span>Çıkış</span>}
          </button>
        </footer>
      </aside>
      <button
        className={` -z-3 absolute -right-10 bottom-20 border border-zinc-600 rounded-r-full w-20   px-2 py-0.5 hover:text-zinc-400 hover:border-zinc-400 transition duration-300`}
        onClick={() => {
          setIsCollapsed(!isCollapsed);
        }}
      >
        {isCollapsed ? (
          <Eye className="ml-auto" />
        ) : (
          <EyeClosedIcon className="ml-auto" />
        )}
      </button>
    </div>
  );
};

export default Sidebar;
