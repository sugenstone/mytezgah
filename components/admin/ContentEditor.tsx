"use client";

import { useState } from "react";
import { upsertSettings } from "@/lib/actions/settings";
import { Plus, Trash2, Save, X } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Stat = { value: string; label: string };
type Highlight = { title: string; description: string };
type Material = { name: string; summary: string; features: string[]; image: string };
type Project = { title: string; location: string; detail: string; image: string };
type ProcessStep = { index: string; title: string; detail: string };

type Hero = {
  title: string;
  subtitle: string;
  cta1: string;
  cta2: string;
  bgImage: string;
};

export type ContentData = {
  hero: Hero;
  stats: Stat[];
  highlights: Highlight[];
  materials: Material[];
  featuredProjects: Project[];
  processSteps: ProcessStep[];
};

// ─── Shared style helpers ─────────────────────────────────────────────────────

const inputCls =
  "w-full bg-[#0f1117] border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[var(--accent)] transition-colors";

const btnPrimary =
  "inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg bg-[var(--accent)] text-white hover:opacity-90 transition-opacity disabled:opacity-50";

const btnSuccess =
  "inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg bg-green-500/20 text-green-400";

const btnDanger =
  "p-1.5 rounded text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors";

const sectionCls = "bg-[#1a1d27] border border-white/5 rounded-xl p-6 space-y-5";

// ─── SaveButton helper ────────────────────────────────────────────────────────

function SaveButton({
  saving,
  saved,
  onSave,
}: {
  saving: boolean;
  saved: boolean;
  onSave: () => void;
}) {
  if (saved)
    return <span className={btnSuccess}><Save size={13} /> Kaydedildi</span>;
  return (
    <button onClick={onSave} disabled={saving} className={btnPrimary}>
      <Save size={13} />
      {saving ? "Kaydediliyor…" : "Kaydet"}
    </button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

const TABS = ["Hero", "İstatistikler", "Özellikler", "Malzemeler", "Projeler", "Süreç Adımları"] as const;
type Tab = (typeof TABS)[number];

export default function ContentEditor({ initial }: { initial: ContentData }) {
  const [tab, setTab] = useState<Tab>("Hero");
  const [data, setData] = useState<ContentData>(initial);

  // per-section saving states
  const [saving, setSaving] = useState<Tab | null>(null);
  const [saved, setSaved] = useState<Tab | null>(null);

  async function save(section: Tab, entries: { key: string; value: string }[]) {
    setSaving(section);
    await upsertSettings(entries);
    setSaving(null);
    setSaved(section);
    setTimeout(() => setSaved(null), 2500);
  }

  function isSaving(t: Tab) { return saving === t; }
  function isSaved(t: Tab) { return saved === t; }

  // ── Hero ────────────────────────────────────────────────────────────────────
  function setHero(field: keyof Hero, val: string) {
    setData((d) => ({ ...d, hero: { ...d.hero, [field]: val } }));
  }
  function saveHero() {
    save("Hero", [
      { key: "hero_title", value: data.hero.title },
      { key: "hero_subtitle", value: data.hero.subtitle },
      { key: "hero_cta1", value: data.hero.cta1 },
      { key: "hero_cta2", value: data.hero.cta2 },
      { key: "hero_bg_image", value: data.hero.bgImage },
    ]);
  }

  // ── Stats ────────────────────────────────────────────────────────────────────
  function setStats(stats: Stat[]) { setData((d) => ({ ...d, stats })); }
  function addStat() { setStats([...data.stats, { value: "", label: "" }]); }
  function removeStat(i: number) { setStats(data.stats.filter((_, idx) => idx !== i)); }
  function updateStat(i: number, field: keyof Stat, val: string) {
    setStats(data.stats.map((s, idx) => idx === i ? { ...s, [field]: val } : s));
  }
  function saveStats() {
    save("İstatistikler", [{ key: "cms_stats", value: JSON.stringify(data.stats) }]);
  }

  // ── Highlights ───────────────────────────────────────────────────────────────
  function setHighlights(h: Highlight[]) { setData((d) => ({ ...d, highlights: h })); }
  function addHighlight() { setHighlights([...data.highlights, { title: "", description: "" }]); }
  function removeHighlight(i: number) { setHighlights(data.highlights.filter((_, idx) => idx !== i)); }
  function updateHighlight(i: number, field: keyof Highlight, val: string) {
    setHighlights(data.highlights.map((h, idx) => idx === i ? { ...h, [field]: val } : h));
  }
  function saveHighlights() {
    save("Özellikler", [{ key: "cms_highlights", value: JSON.stringify(data.highlights) }]);
  }

  // ── Materials ────────────────────────────────────────────────────────────────
  function setMaterials(m: Material[]) { setData((d) => ({ ...d, materials: m })); }
  function addMaterial() {
    setMaterials([...data.materials, { name: "", summary: "", features: [], image: "" }]);
  }
  function removeMaterial(i: number) { setMaterials(data.materials.filter((_, idx) => idx !== i)); }
  function updateMaterial(i: number, field: keyof Omit<Material, "features">, val: string) {
    setMaterials(data.materials.map((m, idx) => idx === i ? { ...m, [field]: val } : m));
  }
  function addFeature(mi: number) {
    setMaterials(data.materials.map((m, idx) =>
      idx === mi ? { ...m, features: [...m.features, ""] } : m
    ));
  }
  function removeFeature(mi: number, fi: number) {
    setMaterials(data.materials.map((m, idx) =>
      idx === mi ? { ...m, features: m.features.filter((_, i) => i !== fi) } : m
    ));
  }
  function updateFeature(mi: number, fi: number, val: string) {
    setMaterials(data.materials.map((m, idx) =>
      idx === mi ? { ...m, features: m.features.map((f, i) => i === fi ? val : f) } : m
    ));
  }
  function saveMaterials() {
    save("Malzemeler", [{ key: "cms_materials", value: JSON.stringify(data.materials) }]);
  }

  // ── Projects ─────────────────────────────────────────────────────────────────
  function setProjects(p: Project[]) { setData((d) => ({ ...d, featuredProjects: p })); }
  function addProject() { setProjects([...data.featuredProjects, { title: "", location: "", detail: "", image: "" }]); }
  function removeProject(i: number) { setProjects(data.featuredProjects.filter((_, idx) => idx !== i)); }
  function updateProject(i: number, field: keyof Project, val: string) {
    setProjects(data.featuredProjects.map((p, idx) => idx === i ? { ...p, [field]: val } : p));
  }
  function saveProjects() {
    save("Projeler", [{ key: "cms_featured_projects", value: JSON.stringify(data.featuredProjects) }]);
  }

  // ── Process Steps ─────────────────────────────────────────────────────────────
  function setSteps(s: ProcessStep[]) { setData((d) => ({ ...d, processSteps: s })); }
  function addStep() { setSteps([...data.processSteps, { index: String(data.processSteps.length + 1).padStart(2, "0"), title: "", detail: "" }]); }
  function removeStep(i: number) { setSteps(data.processSteps.filter((_, idx) => idx !== i)); }
  function updateStep(i: number, field: keyof ProcessStep, val: string) {
    setSteps(data.processSteps.map((s, idx) => idx === i ? { ...s, [field]: val } : s));
  }
  function saveSteps() {
    save("Süreç Adımları", [{ key: "cms_process_steps", value: JSON.stringify(data.processSteps) }]);
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex flex-wrap gap-1 bg-[#13151f] border border-white/5 rounded-xl p-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === t
                ? "bg-white/10 text-white"
                : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      {tab === "Hero" && (
        <section className={sectionCls}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Hero Bölümü</h2>
            <SaveButton saving={isSaving("Hero")} saved={isSaved("Hero")} onSave={saveHero} />
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs text-gray-400">Başlık</span>
            <textarea
              rows={2}
              className={inputCls}
              value={data.hero.title}
              onChange={(e) => setHero("title", e.target.value)}
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs text-gray-400">Alt Başlık</span>
            <textarea
              rows={3}
              className={inputCls}
              value={data.hero.subtitle}
              onChange={(e) => setHero("subtitle", e.target.value)}
            />
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs text-gray-400">Ana Buton</span>
              <input className={inputCls} value={data.hero.cta1} onChange={(e) => setHero("cta1", e.target.value)} />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs text-gray-400">İkinci Buton</span>
              <input className={inputCls} value={data.hero.cta2} onChange={(e) => setHero("cta2", e.target.value)} />
            </label>
          </div>
          <label className="block space-y-1.5">
            <span className="text-xs text-gray-400">Arka Plan Görseli (URL)</span>
            <input className={inputCls} value={data.hero.bgImage} onChange={(e) => setHero("bgImage", e.target.value)} placeholder="https://…" />
            {data.hero.bgImage && (
              <div className="mt-2 h-32 rounded-lg overflow-hidden">
                <img src={data.hero.bgImage} alt="hero bg" className="w-full h-full object-cover" />
              </div>
            )}
          </label>
        </section>
      )}

      {/* ── Stats ────────────────────────────────────────────────────────────── */}
      {tab === "İstatistikler" && (
        <section className={sectionCls}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">İstatistikler</h2>
            <div className="flex items-center gap-2">
              <SaveButton saving={isSaving("İstatistikler")} saved={isSaved("İstatistikler")} onSave={saveStats} />
              <button onClick={addStat} className={btnPrimary}><Plus size={13} /> Ekle</button>
            </div>
          </div>
          <div className="space-y-3">
            {data.stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-3 bg-[#0f1117] border border-white/5 rounded-lg p-3">
                <div className="flex-1 grid grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-[10px] text-gray-500">Değer (ör: 12+)</span>
                    <input className={inputCls} value={stat.value} onChange={(e) => updateStat(i, "value", e.target.value)} placeholder="12+" />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[10px] text-gray-500">Etiket</span>
                    <input className={inputCls} value={stat.label} onChange={(e) => updateStat(i, "label", e.target.value)} placeholder="yıllık deneyim" />
                  </label>
                </div>
                <button onClick={() => removeStat(i)} className={btnDanger}><Trash2 size={14} /></button>
              </div>
            ))}
            {data.stats.length === 0 && (
              <p className="text-sm text-gray-600 text-center py-6">Henüz istatistik yok.</p>
            )}
          </div>
        </section>
      )}

      {/* ── Highlights ────────────────────────────────────────────────────────── */}
      {tab === "Özellikler" && (
        <section className={sectionCls}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Öne Çıkan Özellikler</h2>
            <div className="flex items-center gap-2">
              <SaveButton saving={isSaving("Özellikler")} saved={isSaved("Özellikler")} onSave={saveHighlights} />
              <button onClick={addHighlight} className={btnPrimary}><Plus size={13} /> Ekle</button>
            </div>
          </div>
          <div className="space-y-3">
            {data.highlights.map((h, i) => (
              <div key={i} className="bg-[#0f1117] border border-white/5 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-medium">#{i + 1}</span>
                  <button onClick={() => removeHighlight(i)} className={btnDanger}><Trash2 size={14} /></button>
                </div>
                <label className="block space-y-1">
                  <span className="text-[10px] text-gray-500">Başlık</span>
                  <input className={inputCls} value={h.title} onChange={(e) => updateHighlight(i, "title", e.target.value)} />
                </label>
                <label className="block space-y-1">
                  <span className="text-[10px] text-gray-500">Açıklama</span>
                  <textarea rows={2} className={inputCls} value={h.description} onChange={(e) => updateHighlight(i, "description", e.target.value)} />
                </label>
              </div>
            ))}
            {data.highlights.length === 0 && (
              <p className="text-sm text-gray-600 text-center py-6">Henüz özellik yok.</p>
            )}
          </div>
        </section>
      )}

      {/* ── Materials ─────────────────────────────────────────────────────────── */}
      {tab === "Malzemeler" && (
        <section className={sectionCls}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Malzeme Kartları</h2>
            <div className="flex items-center gap-2">
              <SaveButton saving={isSaving("Malzemeler")} saved={isSaved("Malzemeler")} onSave={saveMaterials} />
              <button onClick={addMaterial} className={btnPrimary}><Plus size={13} /> Ekle</button>
            </div>
          </div>
          <div className="space-y-4">
            {data.materials.map((m, mi) => (
              <div key={mi} className="bg-[#0f1117] border border-white/5 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white font-medium">{m.name || `Malzeme #${mi + 1}`}</span>
                  <button onClick={() => removeMaterial(mi)} className={btnDanger}><Trash2 size={14} /></button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-[10px] text-gray-500">İsim</span>
                    <input className={inputCls} value={m.name} onChange={(e) => updateMaterial(mi, "name", e.target.value)} placeholder="Porselen" />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[10px] text-gray-500">Görsel URL</span>
                    <input className={inputCls} value={m.image} onChange={(e) => updateMaterial(mi, "image", e.target.value)} placeholder="https://…" />
                  </label>
                </div>
                <label className="block space-y-1">
                  <span className="text-[10px] text-gray-500">Özet</span>
                  <textarea rows={3} className={inputCls} value={m.summary} onChange={(e) => updateMaterial(mi, "summary", e.target.value)} />
                </label>
                {/* Features */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-gray-500">Özellikler</span>
                    <button onClick={() => addFeature(mi)} className="text-[10px] text-[var(--accent)] hover:opacity-80">+ Özellik Ekle</button>
                  </div>
                  {m.features.map((f, fi) => (
                    <div key={fi} className="flex items-center gap-2">
                      <input
                        className={inputCls + " flex-1"}
                        value={f}
                        onChange={(e) => updateFeature(mi, fi, e.target.value)}
                        placeholder="UV dayanımlı"
                      />
                      <button onClick={() => removeFeature(mi, fi)} className={btnDanger}><X size={13} /></button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {data.materials.length === 0 && (
              <p className="text-sm text-gray-600 text-center py-6">Henüz malzeme yok.</p>
            )}
          </div>
        </section>
      )}

      {/* ── Projects ──────────────────────────────────────────────────────────── */}
      {tab === "Projeler" && (
        <section className={sectionCls}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Öne Çıkan Projeler</h2>
            <div className="flex items-center gap-2">
              <SaveButton saving={isSaving("Projeler")} saved={isSaved("Projeler")} onSave={saveProjects} />
              <button onClick={addProject} className={btnPrimary}><Plus size={13} /> Ekle</button>
            </div>
          </div>
          <div className="space-y-4">
            {data.featuredProjects.map((p, i) => (
              <div key={i} className="bg-[#0f1117] border border-white/5 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white font-medium">{p.title || `Proje #${i + 1}`}</span>
                  <button onClick={() => removeProject(i)} className={btnDanger}><Trash2 size={14} /></button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-[10px] text-gray-500">Başlık</span>
                    <input className={inputCls} value={p.title} onChange={(e) => updateProject(i, "title", e.target.value)} />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[10px] text-gray-500">Konum</span>
                    <input className={inputCls} value={p.location} onChange={(e) => updateProject(i, "location", e.target.value)} placeholder="Nişantaşı" />
                  </label>
                </div>
                <label className="block space-y-1">
                  <span className="text-[10px] text-gray-500">Açıklama</span>
                  <textarea rows={2} className={inputCls} value={p.detail} onChange={(e) => updateProject(i, "detail", e.target.value)} />
                </label>
                <label className="block space-y-1">
                  <span className="text-[10px] text-gray-500">Görsel URL</span>
                  <input className={inputCls} value={p.image} onChange={(e) => updateProject(i, "image", e.target.value)} placeholder="https://…" />
                  {p.image && (
                    <div className="mt-1.5 h-28 rounded overflow-hidden">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                </label>
              </div>
            ))}
            {data.featuredProjects.length === 0 && (
              <p className="text-sm text-gray-600 text-center py-6">Henüz proje yok.</p>
            )}
          </div>
        </section>
      )}

      {/* ── Process Steps ─────────────────────────────────────────────────────── */}
      {tab === "Süreç Adımları" && (
        <section className={sectionCls}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Süreç Adımları</h2>
            <div className="flex items-center gap-2">
              <SaveButton saving={isSaving("Süreç Adımları")} saved={isSaved("Süreç Adımları")} onSave={saveSteps} />
              <button onClick={addStep} className={btnPrimary}><Plus size={13} /> Ekle</button>
            </div>
          </div>
          <div className="space-y-3">
            {data.processSteps.map((s, i) => (
              <div key={i} className="bg-[#0f1117] border border-white/5 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-mono">{s.index}</span>
                  <button onClick={() => removeStep(i)} className={btnDanger}><Trash2 size={14} /></button>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  <label className="block space-y-1">
                    <span className="text-[10px] text-gray-500">No (01, 02…)</span>
                    <input className={inputCls} value={s.index} onChange={(e) => updateStep(i, "index", e.target.value)} placeholder="01" />
                  </label>
                  <label className="block space-y-1 col-span-3">
                    <span className="text-[10px] text-gray-500">Başlık</span>
                    <input className={inputCls} value={s.title} onChange={(e) => updateStep(i, "title", e.target.value)} placeholder="Keşif" />
                  </label>
                </div>
                <label className="block space-y-1">
                  <span className="text-[10px] text-gray-500">Açıklama</span>
                  <textarea rows={2} className={inputCls} value={s.detail} onChange={(e) => updateStep(i, "detail", e.target.value)} />
                </label>
              </div>
            ))}
            {data.processSteps.length === 0 && (
              <p className="text-sm text-gray-600 text-center py-6">Henüz adım yok.</p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
