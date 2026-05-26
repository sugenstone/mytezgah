import { prisma } from "@/lib/prisma";
import { markMessageRead, deleteMessage } from "@/lib/actions/message";
import { CheckCheck, Trash2 } from "lucide-react";

export default async function MessagesPage() {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });

  const unread = messages.filter((m) => !m.isRead).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Mesajlar</h1>
        <p className="text-sm text-gray-400 mt-1">
          {messages.length} mesaj{unread > 0 && ` — ${unread} okunmamış`}
        </p>
      </div>

      <div className="space-y-3">
        {messages.length === 0 ? (
          <div className="bg-[#1a1d27] border border-white/5 rounded-xl p-8 text-center text-gray-500 text-sm">
            Henüz mesaj yok.
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`bg-[#1a1d27] border rounded-xl p-5 space-y-3 transition-colors ${
                msg.isRead ? "border-white/5" : "border-[var(--accent)]/30"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    {!msg.isRead && (
                      <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" />
                    )}
                    <span className="text-sm font-medium text-white">{msg.name}</span>
                    <span className="text-xs text-gray-500">{msg.email}</span>
                    {msg.phone && <span className="text-xs text-gray-500">{msg.phone}</span>}
                  </div>
                  {msg.subject && (
                    <p className="text-xs text-gray-400">{msg.subject}</p>
                  )}
                  <p className="text-xs text-gray-600">
                    {new Date(msg.createdAt).toLocaleString("tr-TR")}
                  </p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  {!msg.isRead && (
                    <form action={markMessageRead.bind(null, msg.id)}>
                      <button
                        type="submit"
                        className="p-2 text-gray-400 hover:text-green-400 hover:bg-green-500/10 rounded-lg transition-colors"
                        title="Okundu işaretle"
                      >
                        <CheckCheck size={14} />
                      </button>
                    </form>
                  )}
                  <form action={deleteMessage.bind(null, msg.id)}>
                    <button
                      type="submit"
                      className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      title="Sil"
                    >
                      <Trash2 size={14} />
                    </button>
                  </form>
                </div>
              </div>
              <p className="text-sm text-gray-300 whitespace-pre-wrap">{msg.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
