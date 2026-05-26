import { prisma } from "@/lib/prisma";
import { format } from "date-fns";
import { tr } from "date-fns/locale";

export const metadata = {
  title: "Mesajlar | Admin",
};

export default async function MessagesPage() {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Gelen Mesajlar</h1>
      </div>

      <div className="rounded-md border">
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm">
            <thead className="[&_tr]:border-b">
              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                <th className="h-12 px-4 text-left align-middle font-medium text-slate-600 whitespace-nowrap">Durum</th>
                <th className="h-12 px-4 text-left align-middle font-medium text-slate-600 whitespace-nowrap">Ad Soyad</th>
                <th className="h-12 px-4 text-left align-middle font-medium text-slate-600 whitespace-nowrap">E-posta</th>
                <th className="h-12 px-4 text-left align-middle font-medium text-slate-600 whitespace-nowrap">Telefon</th>
                <th className="h-12 px-4 text-left align-middle font-medium text-slate-600">Mesaj</th>
                <th className="h-12 px-4 text-left align-middle font-medium text-slate-600 whitespace-nowrap">Tarih</th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {messages.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-slate-600">
                    Henüz mesaj bulunmuyor.
                  </td>
                </tr>
              ) : (
                messages.map((msg) => (
                  <tr key={msg.id} className={`border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted ${!msg.isRead ? 'bg-muted/20 font-medium' : ''}`}>
                    <td className="p-4 align-middle">
                      {!msg.isRead ? (
                        <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
                      ) : (
                        <span className="flex h-2 w-2 rounded-full bg-stone-300"></span>
                      )}
                    </td>
                    <td className="p-4 align-middle font-medium whitespace-nowrap">{msg.name}</td>
                    <td className="p-4 align-middle whitespace-nowrap">
                      <a href={`mailto:${msg.email}`} className="text-blue-600 hover:underline">{msg.email}</a>
                    </td>
                    <td className="p-4 align-middle whitespace-nowrap">{msg.phone || '-'}</td>
                    <td className="p-4 align-middle max-w-[300px] sm:max-w-md truncate" title={msg.message}>
                      {msg.message}
                    </td>
                    <td className="p-4 align-middle whitespace-nowrap text-slate-600">
                      {format(new Date(msg.createdAt), "d MMM yyyy, HH:mm", { locale: tr })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
