import Link from "next/link";
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  FileText, 
  Image as ImageIcon, 
  LogOut,
  Settings,
  Layers,
  MessageSquare,
  Box,
  ChevronRight
} from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect("/admin/login");
  }

  const menuItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Ürünler", href: "/admin/products", icon: Package },
    { name: "Kategoriler", href: "/admin/categories", icon: Layers },
    { name: "Yüzey Preset", href: "/admin/surface-presets", icon: Box },
    { name: "Blog", href: "/admin/blog", icon: FileText },
    { name: "Medya", href: "/admin/media", icon: ImageIcon },
    { name: "Sayfa Ayarları", href: "/admin/settings", icon: Settings },
    { name: "Mesajlar", href: "/admin/messages", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Professional Sidebar */}
      <aside className="w-72 bg-gray-900 text-white flex flex-col fixed h-full z-30">
        <div className="p-8 border-b border-white/10">
          <Link href="/admin/dashboard" className="text-xl font-light tracking-[0.3em]">
            LAMAR<span className="font-black italic text-sky-500 text-2xl">A</span>
          </Link>
          <p className="text-[10px] text-slate-700 font-bold tracking-widest mt-2 uppercase">Management Suite</p>
        </div>
        
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <Link 
              key={item.name}
              href={item.href} 
              className="flex items-center justify-between px-4 py-3.5 text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-all group"
            >
              <div className="flex items-center">
                <item.icon className="mr-4 w-5 h-5 group-hover:text-sky-500 transition-colors" />
                <span className="text-sm font-bold tracking-tight">{item.name}</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all text-sky-500" />
            </Link>
          ))}
        </nav>
        
        <div className="p-6 border-t border-white/10 bg-black/40">
           <div className="flex items-center gap-4 mb-6 px-2">
              <div className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center font-black text-gray-900">
                {session.user?.email?.[0].toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-black text-white truncate uppercase tracking-tighter">Yönetici Paneli</p>
                <p className="text-[10px] text-sky-500/80 truncate font-bold uppercase tracking-widest">{session.user?.email}</p>
              </div>
           </div>
           <form action={async () => {
             "use server";
             await signOut();
           }}>
             <button className="w-full flex items-center px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-all group">
               <LogOut className="mr-3 w-5 h-5 group-hover:scale-110 transition-transform" />
               <span className="text-sm font-bold">Güvenli Çıkış</span>
             </button>
           </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 ml-72 flex flex-col">
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-12 sticky top-0 z-20">
          <div>
            <h2 className="text-[10px] font-black text-sky-700 uppercase tracking-[0.2em]">SİSTEM DURUMU</h2>
            <p className="text-xl font-black text-gray-900 tracking-tighter uppercase">Lamar Kontrol Merkezi</p>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/" target="_blank" className="text-xs font-bold tracking-widest text-sky-700 border border-sky-700/20 px-4 py-2 rounded-lg hover:bg-sky-700 hover:text-white transition-all">
               SİTEYİ GÖR
            </Link>
          </div>
        </header>
        <main className="p-12">
          {children}
        </main>
      </div>
    </div>
  );
}
