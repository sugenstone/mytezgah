"use client";

import { useState } from "react";
import { upsertSettings } from "@/lib/actions/settings";
import { Plus, Trash2, ArrowUp, ArrowDown } from "lucide-react";

type Link = { label: string; href: string };

type Settings = Record<string, string>;

const inputCls =
  "w-full bg-[#0f1117] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[var(--accent)] transition-colors";
const textareaCls = inputCls + " resize-y min-h-[80px]";

function SaveButton({
  onClick,
  saving,
  saved,
}: {
  onClick: () => void;
  saving: boolean;
  saved: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={saving}
      className={`shrink-0 text-xs px-3 py-1.5 rounded-lg transition-all ${
        saved
          ? "bg-green-500/20 text-green-400"
          : "bg-[var(--accent)] text-white hover:opacity-90"
      }`}
    >
      {saving ? "Kaydediliyor…" : saved ? "✓ Kaydedildi" : "Kaydet"}
    </button>
  );
}

function Panel({
  title,
  description,
  children,
  onSave,
  saving,
  saved,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  onSave: () => void;
  saving: boolean;
  saved: boolean;
}) {
  return (
    <section className="bg-[#1a1d27] border border-white/5 rounded-xl p-6 space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-white">{title}</h2>
          {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
        </div>
        <SaveButton onClick={onSave} saving={saving} saved={saved} />
      </div>
      {children}
    </section>
  );
}

export default function FooterForm({ settings }: { settings: Settings }) {
  const [vals, setVals] = useState<Settings>(settings);
  const [links, setLinks] = useState<Link[]>(() => {
    try { return JSON.parse(settings["footer_links"] || "[]"); } catch { return []; }
  });
  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);

  function val(key: string) { return vals[key] ?? ""; }
  function set(key: string, value: string) { setVals((p) => ({ ...p, [key]: value })); }

  async function save(section: string, entries: { key: string; value: string }[]) {
    setSaving(section);
    await upsertSettings(entries);
    setSaving(null);
    setSaved(section);
    setTimeout(() => setSaved(null), 2000);
  }

  // ── Links helpers ──────────────────────────────────────────────
  function addLink() { setLinks((p) => [...p, { label: "", href: "" }]); }
  function removeLink(i: number) { setLinks((p) => p.filter((_, idx) => idx !== i)); }
  function updateLink(i: number, field: keyof Link, value: string) {
    setLinks((p) => p.map((l, idx) => idx === i ? { ...l, [field]: value } : l));
  }
  function moveLink(i: number, dir: -1 | 1) {
    const next = [...links];
    const j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    setLinks(next);
  }

  return (
    <div className="space-y-8 max-w-2xl">

      {/* ── Kolon 1: Marka ── */}
      <Panel
        title="Kolon 1 — Marka"
        description="Footer'ın sol kolonunda görünen marka bilgileri."
        onSave={() => save("brand", [
          { key: "footer_brand_name", value: val("footer_brand_name") },
          { key: "footer_brand_tagline", value: val("footer_brand_tagline") },
          { key: "footer_brand_description", value: val("footer_brand_description") },
        ])}
        saving={saving === "brand"}
        saved={saved === "brand"}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">Marka Adı</label>
            <input className={inputCls} value={val("footer_brand_name")} onChange={e => set("footer_brand_name", e.target.value)} placeholder="MyTezgah" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">Ana Başlık</label>
            <textarea className={textareaCls} value={val("footer_brand_tagline")} onChange={e => set("footer_brand_tagline", e.target.value)} placeholder="Porselen tezgahta kaliteyi yükseltiyoruz." />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">Açıklama Metni</label>
            <textarea className={textareaCls} rows={3} value={val("footer_brand_description")} onChange={e => set("footer_brand_description", e.target.value)} placeholder="Porselen ve kuvars tezgah üretiminde…" />
          </div>
        </div>
      </Panel>

      {/* ── Kolon 2: Linkler ── */}
      <Panel
        title="Kolon 2 — Hızlı Erişim Linkleri"
        description="Footer'ın orta kolonundaki navigasyon linkleri. Sıralamak için ok butonlarını kullanın."
        onSave={() => save("links", [
          { key: "footer_links_title", value: val("footer_links_title") },
          { key: "footer_links", value: JSON.stringify(links) },
        ])}
        saving={saving === "links"}
        saved={saved === "links"}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">Kolon Başlığı</label>
            <input className={inputCls} value={val("footer_links_title")} onChange={e => set("footer_links_title", e.target.value)} placeholder="Hızlı erişim" />
          </div>

          <div className="space-y-2">
            {links.map((link, i) => (
              <div key={i} className="flex items-center gap-2 bg-black/20 rounded-lg p-2">
                <div className="flex flex-col gap-1">
                  <button onClick={() => moveLink(i, -1)} disabled={i === 0} className="text-gray-600 hover:text-gray-300 disabled:opacity-20 transition-colors">
                    <ArrowUp className="h-3 w-3" />
                  </button>
                  <button onClick={() => moveLink(i, 1)} disabled={i === links.length - 1} className="text-gray-600 hover:text-gray-300 disabled:opacity-20 transition-colors">
                    <ArrowDown className="h-3 w-3" />
                  </button>
                </div>
                <input
                  className="flex-1 bg-black/30 border border-white/10 rounded px-2 py-1.5 text-sm text-gray-100 focus:outline-none focus:border-[var(--accent)]"
                  value={link.label}
                  onChange={e => updateLink(i, "label", e.target.value)}
                  placeholder="Menü metni"
                />
                <input
                  className="flex-1 bg-black/30 border border-white/10 rounded px-2 py-1.5 text-sm text-gray-100 focus:outline-none focus:border-[var(--accent)]"
                  value={link.href}
                  onChange={e => updateLink(i, "href", e.target.value)}
                  placeholder="/sayfa"
                />
                <button onClick={() => removeLink(i)} className="text-gray-600 hover:text-red-400 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={addLink}
            className="flex items-center gap-2 text-xs text-[var(--accent)] hover:opacity-80 transition-opacity"
          >
            <Plus className="h-3.5 w-3.5" />
            Link ekle
          </button>
        </div>
      </Panel>

      {/* ── Kolon 3: İletişim notu ── */}
      <section className="bg-[#1a1d27] border border-white/5 rounded-xl p-6">
        <h2 className="text-sm font-semibold text-white">Kolon 3 — İletişim Bilgileri</h2>
        <p className="text-xs text-gray-500 mt-1">
          Bu kolon <span className="text-gray-400 font-medium">Site Ayarları → İletişim Bilgileri</span> bölümünden yönetilir (telefon, e-posta, adres, çalışma saatleri).
        </p>
        <a href="/admin/settings" className="inline-block mt-3 text-xs text-[var(--accent)] hover:opacity-80 transition-opacity">
          → Site Ayarları&apos;na git
        </a>
      </section>

      {/* ── Alt bar ── */}
      <Panel
        title="Alt Bar"
        description="Footer'ın en altındaki copyright ve kısa açıklama satırları."
        onSave={() => save("bottom", [
          { key: "footer_copyright", value: val("footer_copyright") },
          { key: "footer_tagline", value: val("footer_tagline") },
        ])}
        saving={saving === "bottom"}
        saved={saved === "bottom"}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">Copyright</label>
            <input className={inputCls} value={val("footer_copyright")} onChange={e => set("footer_copyright", e.target.value)} placeholder="© 2026 MyTezgah. Tüm hakları saklıdır." />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">Kısa Açıklama</label>
            <input className={inputCls} value={val("footer_tagline")} onChange={e => set("footer_tagline", e.target.value)} placeholder="İstanbul merkezli porselen mutfak tezgahı imalatı" />
          </div>
        </div>
      </Panel>

    </div>
  );
}
