import Link from "next/link";
import React from "react";
import { LayoutDashboard, MessageSquare, CalendarDays, LogOut } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      {/* Admin Navbar */}
      <nav className="bg-slate-900 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-8">
              <Link href="/admin/view-messages" className="flex items-center gap-2 font-bold text-xl text-white hover:text-blue-400 transition-colors">
                <LayoutDashboard className="h-6 w-6 text-blue-500" />
                Admin Panel
              </Link>
              
              <div className="hidden md:flex items-center gap-1">
                <Link href="/admin/view-messages" className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
                  <MessageSquare className="h-4 w-4" />
                  Messages
                </Link>
                <Link href="/admin/view-bookings" className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
                  <CalendarDays className="h-4 w-4" />
                  Bookings
                </Link>
              </div>
            </div>
            
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors border border-slate-700">
                <LogOut className="h-4 w-4" />
                Back to Site
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Admin Content Area */}
      <main className="grow w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
