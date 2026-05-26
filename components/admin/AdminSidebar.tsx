"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Tag,
  Package,
  Layers,
  Image,
  Settings,
  MessageSquare,
  LogOut,
  ExternalLink,
  FileText,
  PanelBottom,
  FolderOpen,
  BookOpen,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/brands", label: "Markalar", icon: Tag },
  { href: "/admin/products", label: "Ürünler", icon: Package },
  { href: "/admin/projects", label: "Projeler", icon: FolderOpen },
  { href: "/admin/blog", label: "Blog", icon: BookOpen },
  { href: "/admin/surface-presets", label: "Yüzey Preset", icon: Layers },
  { href: "/admin/media", label: "Medya", icon: Image },
  { href: "/admin/icerik", label: "İçerik", icon: FileText },
  { href: "/admin/pages", label: "Sayfalar", icon: Layers },
  { href: "/admin/footer", label: "Footer", icon: PanelBottom },
  { href: "/admin/settings", label: "Site Ayarları", icon: Settings },
  { href: "/admin/messages", label: "Mesajlar", icon: MessageSquare },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 bg-[#13151f] border-r border-white/5 flex flex-col min-h-screen">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/5">
        <span className="text-white font-bold text-lg tracking-tight">
          mytezgah
        </span>
        <span className="text-[10px] text-gray-500 ml-2 uppercase tracking-widest">
          admin
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href || (href !== "/admin/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active
                  ? "bg-white/10 text-white"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-white/5 space-y-0.5">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
        >
          <ExternalLink size={16} />
          Siteyi Görüntüle
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
        >
          <LogOut size={16} />
          Çıkış Yap
        </button>
      </div>
    </aside>
  );
}
