import { Bell, Mail, Search, Settings, User } from "lucide-react";
import { FC, Suspense } from "react";
import AnalyseLoader from "../analyse-loader";
import { wait } from "@/utils/service";

import Statistics from "./statistics";

const Header: FC = async () => {

  return (
    <>
      <header className="bg-zinc-900 border-b border-zinc-600 px-6 py-4">
        <div className="flex items-center justify-between grap-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 size-4" />
              <input
                placeholder="Ticket ara..."
                type="text"
                className="w-full pl-10 pr-4 py-2 border-zinc-700 rounded-lg bg-zinc-700 text-gray-100 placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-100 hover:bg-zinc-800 rounded-lg transition duration-300">
                <Bell className="size-5" />
                <span className="absolute -top-1 -right-1 size-3 bg-red-500 p-2 rounded-full text-xs text-white flex items-center justify-center">
                  3
                </span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-100 hover:bg-zinc-800 rounded-lg transition duration-300">
                <Mail className="size-5" />
                <span className="absolute -top-1 -right-1 size-3 bg-red-500 p-2 rounded-full text-xs text-white flex items-center justify-center">
                  2
                </span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-100 hover:bg-zinc-800 rounded-lg transition duration-300">
                <Settings className="size-5" />
              </button>
            </div>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 p-2 hover:bg-zinc-800 rounded-lg transition">
                <div className="size-8 rounded-full bg-blue-600 grid place-items-center">
                  <User className="size-5 text-white" />
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm text-gray-100"> Kullanıcı</p>
                  <p className="text-xs text-gray-400">Admin</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>
      <Suspense fallback={<AnalyseLoader />}>
        <Statistics />
      </Suspense>
    </>
  );
};

export default Header;
