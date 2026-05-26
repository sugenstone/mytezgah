"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  PageBlock, BLOCK_LABELS, PAGES, BlockData,
  HeroData, PageIntroData, ContentImageData, ContentImageItem,
  GridData, GridItem, StatsData, StatItem,
  ProcessData, ProcessStep, ContactData, ContactDetail,
  AboutUsData, AboutUsService, AboutUsStat,
  MapData, CtaData, BrandMarqueeData,
} from "@/lib/blocks";
import { updatePageBlock, updatePageBlockPages } from "@/lib/actions/blocks";
import MediaPickerModal from "@/components/admin/MediaPickerModal";

// ─── Reusable field primitives ────────────────────────────────────────────────

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">{label}</label>
      {children}
    </div>
  );
}

const inputCls = "w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:border-indigo-500 placeholder:text-gray-600";
const textareaCls = inputCls + " resize-y";

function Input({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return <input className={inputCls} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />;
}

function Textarea({ value, onChange, rows = 3, placeholder }: { value: string; onChange: (v: string) => void; rows?: number; placeholder?: string }) {
  return <textarea className={textareaCls} rows={rows} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />;
}

function Select<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[] }) {
  return (
    <select className={inputCls} value={value} onChange={e => onChange(e.target.value as T)}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <div
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-6 rounded-full transition-colors ${checked ? "bg-indigo-600" : "bg-white/10"}`}
      >
        <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${checked ? "translate-x-4" : ""}`} />
      </div>
      <span className="text-sm text-gray-300">{label}</span>
    </label>
  );
}

function SectionDivider({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 pt-2">
      <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest whitespace-nowrap">{title}</span>
      <div className="flex-1 h-px bg-white/10" />
    </div>
  );
}

function ArrayCard({ index, total, onMoveUp, onMoveDown, onRemove, children }: {
  index: number; total: number; onMoveUp: () => void; onMoveDown: () => void; onRemove: () => void; children: React.ReactNode;
}) {
  return (
    <div className="bg-black/20 border border-white/10 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-gray-500">#{index + 1}</span>
        <div className="flex gap-1">
          <button type="button" disabled={index === 0} onClick={onMoveUp} className="text-gray-500 hover:text-white disabled:opacity-20 px-1.5 py-0.5 text-xs rounded">↑</button>
          <button type="button" disabled={index === total - 1} onClick={onMoveDown} className="text-gray-500 hover:text-white disabled:opacity-20 px-1.5 py-0.5 text-xs rounded">↓</button>
          <button type="button" onClick={onRemove} className="text-red-500 hover:text-red-400 px-1.5 py-0.5 text-xs rounded ml-1">Sil</button>
        </div>
      </div>
      {children}
    </div>
  );
}

function addBtn(label: string, onClick: () => void) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-center text-xs text-indigo-400 hover:text-indigo-300 border border-dashed border-indigo-500/40 hover:border-indigo-400/60 rounded-lg py-2 transition-colors"
    >
      + {label}
    </button>
  );
}

function ImageInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="flex gap-2">
        <input
          className={inputCls}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder ?? "/uploads/..."}
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="shrink-0 px-3 py-2 text-xs bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap"
        >
          Medya Seç
        </button>
      </div>
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="mt-1.5 h-16 w-auto rounded-lg object-cover border border-white/10" />
      )}
      <MediaPickerModal open={open} onClose={() => setOpen(false)} onSelect={url => { onChange(url); setOpen(false); }} />
    </>
  );
}

function moveItem<T>(arr: T[], from: number, to: number): T[] {
  const next = [...arr];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

// ─── Per-type form editors ────────────────────────────────────────────────────

function HeroForm({
  data,
  onChange,
  products,
}: {
  data: HeroData;
  onChange: (d: HeroData) => void;
  products: { id: string; name: string; mainImage: string | null }[];
}) {
  const set = <K extends keyof HeroData>(k: K, v: HeroData[K]) => onChange({ ...data, [k]: v });
  return (
    <div className="space-y-4">
      <Field label="Başlık"><Input value={data.title} onChange={v => set("title", v)} /></Field>
      <Field label="Alt başlık"><Textarea value={data.subtitle} onChange={v => set("subtitle", v)} rows={2} /></Field>

      <Field label="Sağ panel">
        <select
          value={data.scene ?? "none"}
          onChange={e => set("scene", e.target.value as HeroData["scene"])}
          className={inputCls}
        >
          <option value="none">Statik görsel</option>
          <option value="viewer">3D ürün görüntüleyici</option>
        </select>
      </Field>

      {data.scene === "viewer" && (
        <Field label="Görüntülenecek ürün">
          <select
            value={data.sceneProductId ?? ""}
            onChange={e => set("sceneProductId", e.target.value)}
            className={inputCls}
          >
            <option value="">— Ürün seçin —</option>
            {products.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </Field>
      )}

      {(!data.scene || data.scene === "none") && (
        <Field label="Arka plan görseli">
          <ImageInput value={data.bgImage} onChange={v => set("bgImage", v)} placeholder="/uploads/..." />
        </Field>
      )}

      <SectionDivider title="Birinci buton" />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Etiket"><Input value={data.cta1Label} onChange={v => set("cta1Label", v)} /></Field>
        <Field label="Bağlantı"><Input value={data.cta1Href} onChange={v => set("cta1Href", v)} placeholder="/teklif" /></Field>
      </div>
      <SectionDivider title="İkinci buton" />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Etiket"><Input value={data.cta2Label} onChange={v => set("cta2Label", v)} /></Field>
        <Field label="Bağlantı"><Input value={data.cta2Href} onChange={v => set("cta2Href", v)} placeholder="/galeri" /></Field>
      </div>
    </div>
  );
}

function PageIntroForm({ data, onChange }: { data: PageIntroData; onChange: (d: PageIntroData) => void }) {
  const set = <K extends keyof PageIntroData>(k: K, v: PageIntroData[K]) => onChange({ ...data, [k]: v });
  return (
    <div className="space-y-4">
      <Field label="Üst etiket (eyebrow)"><Input value={data.eyebrow} onChange={v => set("eyebrow", v)} /></Field>
      <Field label="Başlık"><Input value={data.title} onChange={v => set("title", v)} /></Field>
      <Field label="Açıklama"><Textarea value={data.description ?? ""} onChange={v => set("description", v)} rows={3} /></Field>
      <Field label="Yan not (aside)"><Textarea value={data.aside ?? ""} onChange={v => set("aside", v)} rows={2} /></Field>
    </div>
  );
}

function ContentImageForm({ data, onChange }: { data: ContentImageData; onChange: (d: ContentImageData) => void }) {
  const setItems = (items: ContentImageItem[]) => onChange({ ...data, items });

  function setItem(i: number, upd: Partial<ContentImageItem>) {
    const next = data.items.map((it, idx) => idx === i ? { ...it, ...upd } : it);
    setItems(next);
  }

  return (
    <div className="space-y-4">
      <SectionDivider title="İçerik öğeleri" />
      {data.items.map((item, i) => (
        <ArrayCard
          key={i} index={i} total={data.items.length}
          onMoveUp={() => setItems(moveItem(data.items, i, i - 1))}
          onMoveDown={() => setItems(moveItem(data.items, i, i + 1))}
          onRemove={() => setItems(data.items.filter((_, idx) => idx !== i))}
        >
          <Field label="Ad"><Input value={item.name} onChange={v => setItem(i, { name: v })} /></Field>
          <Field label="Özet"><Textarea value={item.summary} onChange={v => setItem(i, { summary: v })} rows={2} /></Field>
          <Field label="Özellikler (her satır bir özellik)">
            <Textarea
              value={item.features.join("\n")}
              onChange={v => setItem(i, { features: v.split("\n").filter(Boolean) })}
              rows={4}
              placeholder={"Özellik 1\nÖzellik 2"}
            />
          </Field>
          <Field label="Görsel"><ImageInput value={item.image} onChange={v => setItem(i, { image: v })} /></Field>
          <Field label="Görsel konumu">
            <Select
              value={item.imagePosition ?? "left"}
              onChange={v => setItem(i, { imagePosition: v })}
              options={[{ value: "left", label: "Sol" }, { value: "right", label: "Sağ" }]}
            />
          </Field>
        </ArrayCard>
      ))}
      {addBtn("Yeni öğe ekle", () => setItems([...data.items, { name: "", summary: "", features: [], image: "", imagePosition: "left" }]))}
    </div>
  );
}

function GridForm({ data, onChange }: { data: GridData; onChange: (d: GridData) => void }) {
  const set = <K extends keyof GridData>(k: K, v: GridData[K]) => onChange({ ...data, [k]: v });
  const setItems = (items: GridItem[]) => onChange({ ...data, items });

  function setItem(i: number, upd: Partial<GridItem>) {
    onChange({ ...data, items: data.items.map((it, idx) => idx === i ? { ...it, ...upd } : it) });
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Başlık"><Input value={data.title ?? ""} onChange={v => set("title", v)} /></Field>
        <Field label="Alt başlık"><Input value={data.subtitle ?? ""} onChange={v => set("subtitle", v)} /></Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Sütun sayısı">
          <Select value={String(data.columns ?? 3) as "2" | "3" | "4"} onChange={v => set("columns", Number(v) as 2 | 3 | 4)} options={[{ value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }]} />
        </Field>
        <Field label="Varyant">
          <Select value={data.variant ?? "card"} onChange={v => set("variant", v)} options={[{ value: "card", label: "Kart" }, { value: "highlight", label: "Öne çıkan" }, { value: "project", label: "Proje" }]} />
        </Field>
      </div>
      <SectionDivider title="Kartlar" />
      {data.items.map((item, i) => (
        <ArrayCard
          key={i} index={i} total={data.items.length}
          onMoveUp={() => setItems(moveItem(data.items, i, i - 1))}
          onMoveDown={() => setItems(moveItem(data.items, i, i + 1))}
          onRemove={() => setItems(data.items.filter((_, idx) => idx !== i))}
        >
          <Field label="Başlık"><Input value={item.title} onChange={v => setItem(i, { title: v })} /></Field>
          <Field label="Açıklama"><Textarea value={item.description ?? ""} onChange={v => setItem(i, { description: v })} rows={2} /></Field>
          <Field label="Görsel"><ImageInput value={item.image ?? ""} onChange={v => setItem(i, { image: v })} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Etiket"><Input value={item.tag ?? ""} onChange={v => setItem(i, { tag: v })} /></Field>
            <Field label="Konum"><Input value={item.location ?? ""} onChange={v => setItem(i, { location: v })} /></Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Detay"><Input value={item.detail ?? ""} onChange={v => setItem(i, { detail: v })} /></Field>
            <Field label="Bağlantı (href)"><Input value={item.href ?? ""} onChange={v => setItem(i, { href: v })} placeholder="/..." /></Field>
          </div>
        </ArrayCard>
      ))}
      {addBtn("Yeni kart ekle", () => setItems([...data.items, { title: "" }]))}
    </div>
  );
}

function StatsForm({ data, onChange }: { data: StatsData; onChange: (d: StatsData) => void }) {
  const setItems = (items: StatItem[]) => onChange({ ...data, items });
  function setItem(i: number, upd: Partial<StatItem>) {
    onChange({ ...data, items: data.items.map((it, idx) => idx === i ? { ...it, ...upd } : it) });
  }
  return (
    <div className="space-y-4">
      <Field label="Varyant">
        <Select value={data.variant ?? "strip"} onChange={v => onChange({ ...data, variant: v })} options={[{ value: "strip", label: "Şerit" }, { value: "bordered", label: "Çerçeveli" }]} />
      </Field>
      <SectionDivider title="İstatistikler" />
      {data.items.map((item, i) => (
        <ArrayCard
          key={i} index={i} total={data.items.length}
          onMoveUp={() => setItems(moveItem(data.items, i, i - 1))}
          onMoveDown={() => setItems(moveItem(data.items, i, i + 1))}
          onRemove={() => setItems(data.items.filter((_, idx) => idx !== i))}
        >
          <div className="grid grid-cols-2 gap-3">
            <Field label="Değer"><Input value={item.value} onChange={v => setItem(i, { value: v })} placeholder="500+" /></Field>
            <Field label="Etiket"><Input value={item.label} onChange={v => setItem(i, { label: v })} placeholder="Tamamlanan proje" /></Field>
          </div>
        </ArrayCard>
      ))}
      {addBtn("Yeni istatistik ekle", () => setItems([...data.items, { value: "", label: "" }]))}
    </div>
  );
}

function ProcessForm({ data, onChange }: { data: ProcessData; onChange: (d: ProcessData) => void }) {
  const setSteps = (steps: ProcessStep[]) => onChange({ ...data, steps });
  function setStep(i: number, upd: Partial<ProcessStep>) {
    onChange({ ...data, steps: data.steps.map((s, idx) => idx === i ? { ...s, ...upd } : s) });
  }
  return (
    <div className="space-y-4">
      <Field label="Bölüm başlığı"><Input value={data.title ?? ""} onChange={v => onChange({ ...data, title: v })} /></Field>
      <SectionDivider title="Adımlar" />
      {data.steps.map((step, i) => (
        <ArrayCard
          key={i} index={i} total={data.steps.length}
          onMoveUp={() => setSteps(moveItem(data.steps, i, i - 1))}
          onMoveDown={() => setSteps(moveItem(data.steps, i, i + 1))}
          onRemove={() => setSteps(data.steps.filter((_, idx) => idx !== i))}
        >
          <div className="grid grid-cols-4 gap-3">
            <Field label="No"><Input value={step.index} onChange={v => setStep(i, { index: v })} placeholder="01" /></Field>
            <div className="col-span-3"><Field label="Başlık"><Input value={step.title} onChange={v => setStep(i, { title: v })} /></Field></div>
          </div>
          <Field label="Açıklama"><Textarea value={step.detail} onChange={v => setStep(i, { detail: v })} rows={2} /></Field>
        </ArrayCard>
      ))}
      {addBtn("Yeni adım ekle", () => setSteps([...data.steps, { index: String(data.steps.length + 1).padStart(2, "0"), title: "", detail: "" }]))}
    </div>
  );
}

function ContactForm({ data, onChange }: { data: ContactData; onChange: (d: ContactData) => void }) {
  const set = <K extends keyof ContactData>(k: K, v: ContactData[K]) => onChange({ ...data, [k]: v });
  const setDetails = (details: ContactDetail[]) => onChange({ ...data, details });
  function setDetail(i: number, upd: Partial<ContactDetail>) {
    onChange({ ...data, details: data.details.map((d, idx) => idx === i ? { ...d, ...upd } : d) });
  }
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Üst etiket"><Input value={data.eyebrow ?? ""} onChange={v => set("eyebrow", v)} /></Field>
        <Field label="Başlık"><Input value={data.title ?? ""} onChange={v => set("title", v)} /></Field>
      </div>
      <Toggle label="İletişim formunu göster" checked={data.showForm} onChange={v => set("showForm", v)} />
      <SectionDivider title="İletişim bilgileri" />
      {data.details.map((detail, i) => (
        <ArrayCard
          key={i} index={i} total={data.details.length}
          onMoveUp={() => setDetails(moveItem(data.details, i, i - 1))}
          onMoveDown={() => setDetails(moveItem(data.details, i, i + 1))}
          onRemove={() => setDetails(data.details.filter((_, idx) => idx !== i))}
        >
          <div className="grid grid-cols-2 gap-3">
            <Field label="Etiket"><Input value={detail.label} onChange={v => setDetail(i, { label: v })} placeholder="Telefon" /></Field>
            <Field label="Değer"><Input value={detail.value} onChange={v => setDetail(i, { value: v })} placeholder="+90 555..." /></Field>
          </div>
        </ArrayCard>
      ))}
      {addBtn("Yeni bilgi ekle", () => setDetails([...data.details, { label: "", value: "" }]))}
    </div>
  );
}

const ICON_OPTIONS = [
  "Ruler", "Layers", "Shield", "Sparkles", "Wrench", "Headphones",
  "Pen", "PaintBucket", "Home", "PenTool", "Building2",
  "Award", "Users", "Calendar", "TrendingUp", "Package", "Settings", "Zap",
];

function AboutUsForm({ data, onChange }: { data: AboutUsData; onChange: (d: AboutUsData) => void }) {
  const set = <K extends keyof AboutUsData>(k: K, v: AboutUsData[K]) => onChange({ ...data, [k]: v });
  const services = data.services ?? [];
  const stats = data.stats ?? [];

  function setService(i: number, upd: Partial<AboutUsService>) {
    const next = services.map((s, idx) => idx === i ? { ...s, ...upd } : s);
    set("services", next);
  }
  function setStat(i: number, upd: Partial<AboutUsStat>) {
    const next = stats.map((s, idx) => idx === i ? { ...s, ...upd } : s);
    set("stats", next);
  }

  return (
    <div className="space-y-4">
      {/* Genel */}
      <SectionDivider title="Genel" />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Üst etiket"><Input value={data.eyebrow ?? ""} onChange={v => set("eyebrow", v)} /></Field>
        <Field label="Başlık"><Input value={data.title ?? ""} onChange={v => set("title", v)} /></Field>
      </div>
      <Field label="Açıklama"><Textarea value={data.description ?? ""} onChange={v => set("description", v)} rows={3} /></Field>
      <Field label="Görsel"><ImageInput value={data.image ?? ""} onChange={v => set("image", v)} /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Görsel buton etiketi"><Input value={data.ctaLabel ?? ""} onChange={v => set("ctaLabel", v)} placeholder="Projelerimizi İncele" /></Field>
        <Field label="Görsel buton linki"><Input value={data.ctaHref ?? ""} onChange={v => set("ctaHref", v)} placeholder="/galeri" /></Field>
      </div>

      {/* Hizmetler */}
      <SectionDivider title="Hizmetler" />
      {services.map((s, i) => (
        <ArrayCard
          key={i} index={i} total={services.length}
          onMoveUp={() => set("services", moveItem(services, i, i - 1))}
          onMoveDown={() => set("services", moveItem(services, i, i + 1))}
          onRemove={() => set("services", services.filter((_, idx) => idx !== i))}
        >
          <div className="grid grid-cols-2 gap-3">
            <Field label="İkon">
              <Select
                value={s.icon}
                onChange={v => setService(i, { icon: v })}
                options={ICON_OPTIONS.map(o => ({ value: o, label: o }))}
              />
            </Field>
            <Field label="Konum">
              <Select
                value={s.position}
                onChange={v => setService(i, { position: v as "left" | "right" })}
                options={[{ value: "left", label: "Sol" }, { value: "right", label: "Sağ" }]}
              />
            </Field>
          </div>
          <Field label="Başlık"><Input value={s.title} onChange={v => setService(i, { title: v })} /></Field>
          <Field label="Açıklama"><Textarea value={s.description} onChange={v => setService(i, { description: v })} rows={2} /></Field>
        </ArrayCard>
      ))}
      {addBtn("Yeni hizmet ekle", () => set("services", [...services, { icon: "Sparkles", title: "", description: "", position: "left" }]))}

      {/* İstatistikler */}
      <SectionDivider title="İstatistikler" />
      {stats.map((s, i) => (
        <ArrayCard
          key={i} index={i} total={stats.length}
          onMoveUp={() => set("stats", moveItem(stats, i, i - 1))}
          onMoveDown={() => set("stats", moveItem(stats, i, i + 1))}
          onRemove={() => set("stats", stats.filter((_, idx) => idx !== i))}
        >
          <div className="grid grid-cols-3 gap-3">
            <Field label="İkon">
              <Select
                value={s.icon}
                onChange={v => setStat(i, { icon: v })}
                options={ICON_OPTIONS.map(o => ({ value: o, label: o }))}
              />
            </Field>
            <Field label="Değer">
              <input
                type="number"
                className={inputCls}
                value={s.value}
                onChange={e => setStat(i, { value: Number(e.target.value) })}
              />
            </Field>
            <Field label="Sonek"><Input value={s.suffix} onChange={v => setStat(i, { suffix: v })} placeholder="+" /></Field>
          </div>
          <Field label="Etiket"><Input value={s.label} onChange={v => setStat(i, { label: v })} /></Field>
        </ArrayCard>
      ))}
      {addBtn("Yeni istatistik ekle", () => set("stats", [...stats, { icon: "Award", value: 0, label: "", suffix: "" }]))}

      {/* CTA Banner */}
      <SectionDivider title="Alt CTA Bant" />
      <Field label="Başlık"><Input value={data.ctaBannerTitle ?? ""} onChange={v => set("ctaBannerTitle", v)} /></Field>
      <Field label="Açıklama"><Input value={data.ctaBannerDescription ?? ""} onChange={v => set("ctaBannerDescription", v)} /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Buton etiketi"><Input value={data.ctaBannerLabel ?? ""} onChange={v => set("ctaBannerLabel", v)} /></Field>
        <Field label="Buton linki"><Input value={data.ctaBannerHref ?? ""} onChange={v => set("ctaBannerHref", v)} placeholder="/teklif" /></Field>
      </div>
    </div>
  );
}

function MapForm({ data, onChange }: { data: MapData; onChange: (d: MapData) => void }) {
  const set = <K extends keyof MapData>(k: K, v: MapData[K]) => onChange({ ...data, [k]: v });

  const previewUrl = data.embedUrl ||
    (data.lat != null && data.lng != null
      ? `https://maps.google.com/maps?q=${data.lat},${data.lng}&z=${data.zoom ?? 16}&output=embed`
      : "");

  return (
    <div className="space-y-4">
      <Field label="Etiket / Başlık">
        <Input value={data.title ?? ""} onChange={v => set("title", v)} placeholder="Bizi ziyaret edin" />
      </Field>

      <SectionDivider title="Konum (koordinat ile)" />
      <p className="text-xs text-gray-500">
        Google Maps&apos;te konumunuza tıklayın → ekranda beliren koordinatları kopyalayın (örn. <span className="text-gray-400 font-mono">41.01234, 28.97890</span>).
      </p>
      <div className="grid grid-cols-3 gap-3">
        <Field label="Enlem (lat)">
          <input
            type="number"
            step="0.00001"
            className={inputCls}
            value={data.lat ?? ""}
            placeholder="41.01234"
            onChange={e => set("lat", e.target.value ? Number(e.target.value) : undefined)}
          />
        </Field>
        <Field label="Boylam (lng)">
          <input
            type="number"
            step="0.00001"
            className={inputCls}
            value={data.lng ?? ""}
            placeholder="28.97890"
            onChange={e => set("lng", e.target.value ? Number(e.target.value) : undefined)}
          />
        </Field>
        <Field label="Yakınlık (1–20)">
          <input
            type="number"
            className={inputCls}
            value={data.zoom ?? 16}
            min={1}
            max={20}
            onChange={e => set("zoom", Number(e.target.value))}
          />
        </Field>
      </div>

      <SectionDivider title="veya iframe URL (manuel)" />
      <Textarea
        value={data.embedUrl ?? ""}
        onChange={v => set("embedUrl", v || undefined)}
        rows={2}
        placeholder={'Google Maps → Paylaş → Haritayı yerleştir → "src" içindeki URL'}
      />

      <Field label="Yükseklik (px)">
        <input
          type="number"
          className={inputCls}
          value={data.height ?? 480}
          min={200}
          max={900}
          onChange={e => set("height", Number(e.target.value))}
        />
      </Field>

      {previewUrl && (
        <div className="rounded-lg overflow-hidden border border-white/10">
          <iframe
            src={previewUrl}
            width="100%"
            height={data.height ?? 480}
            style={{ border: 0, display: "block" }}
            loading="lazy"
            title="Harita önizleme"
          />
        </div>
      )}
    </div>
  );
}

// ─── Cta form ─────────────────────────────────────────────────────────────────

function CtaForm({ data, onChange }: { data: CtaData; onChange: (d: CtaData) => void }) {
  const set = <K extends keyof CtaData>(k: K, v: CtaData[K]) => onChange({ ...data, [k]: v });
  return (
    <div className="space-y-4">
      <Field label="Ust Etiket (Eyebrow)">
        <Input value={data.eyebrow ?? ""} onChange={v => set("eyebrow", v)} placeholder="Ücretsiz keşif" />
      </Field>
      <Field label="Başlık">
        <Input value={data.title} onChange={v => set("title", v)} placeholder="Projeniz için hemen arayın" />
      </Field>
      <Field label="Açıklama (opsiyonel)">
        <Textarea
          value={data.description ?? ""}
          onChange={v => set("description", v || undefined)}
          rows={2}
          placeholder="Fiyat teklifi veya keşif için bize ulaşın."
        />
      </Field>
      <SectionDivider title="Telefon" />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Telefon (tel: href)">
          <Input value={data.phone ?? ""} onChange={v => set("phone", v)} placeholder="+905551234567" />
        </Field>
        <Field label="Görünen numara">
          <Input value={data.phoneLabel ?? ""} onChange={v => set("phoneLabel", v)} placeholder="+90 555 123 45 67" />
        </Field>
      </div>
      <SectionDivider title="İkincil buton (opsiyonel)" />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Buton metni">
          <Input value={data.ctaLabel ?? ""} onChange={v => set("ctaLabel", v || undefined)} placeholder="Teklif formu" />
        </Field>
        <Field label="Buton linki">
          <Input value={data.ctaHref ?? ""} onChange={v => set("ctaHref", v || undefined)} placeholder="/teklif" />
        </Field>
      </div>
      <Field label="Arka plan stili">
        <select
          className={inputCls}
          value={data.variant ?? "dark"}
          onChange={e => set("variant", e.target.value as CtaData["variant"])}
        >
          <option value="dark">Koyu (siyah)</option>
          <option value="accent">Altın / Aksan rengi</option>
          <option value="light">Açık (beyaz)</option>
        </select>
      </Field>
    </div>
  );
}

// ─── Main form component ──────────────────────────────────────────────────────

function BrandMarqueeForm({ data, onChange }: { data: BrandMarqueeData; onChange: (d: BrandMarqueeData) => void }) {
  const set = <K extends keyof BrandMarqueeData>(k: K, v: BrandMarqueeData[K]) => onChange({ ...data, [k]: v });
  return (
    <div className="space-y-4">
      <Field label="Üst etiket (opsiyonel)">
        <Input value={data.eyebrow ?? ""} onChange={v => set("eyebrow", v || undefined)} placeholder="Çalıştığımız markalar" />
      </Field>
      <Field label="Animasyon hızı (saniye — küçük = hızlı)">
        <input
          type="range" min={10} max={80} step={5}
          value={data.speed ?? 30}
          onChange={e => set("speed", Number(e.target.value))}
          className="w-full accent-indigo-500"
        />
        <p className="text-xs text-gray-500 mt-1">{data.speed ?? 30} saniye / döngü</p>
      </Field>
      <p className="text-xs text-gray-500 border border-white/10 rounded p-3">
        Logolar veritabanındaki <strong>aktif markaların</strong> logo görseli alanından otomatik çekilir.
        Admin &rarr; Markalar bölümünden logo yükleyebilirsiniz.
      </p>
    </div>
  );
}

// ─── Main form component ──────────────────────────────────────────────────────

interface Props {
  block: PageBlock;
  page: string;
  products?: { id: string; name: string; mainImage: string | null }[];
}

export default function EditBlockForm({ block, page, products = [] }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [data, setData] = useState<BlockData>(block.data);
  const [selectedPages, setSelectedPages] = useState<string[]>(block.pages);

  function togglePage(key: string) {
    setSelectedPages((prev) =>
      prev.includes(key) ? prev.filter((p) => p !== key) : [...prev, key]
    );
  }

  function renderFields() {
    switch (block.type) {
      case "hero":           return <HeroForm data={data as HeroData} onChange={setData} products={products} />;
      case "page_intro":     return <PageIntroForm data={data as PageIntroData} onChange={setData} />;
      case "content_image":  return <ContentImageForm data={data as ContentImageData} onChange={setData} />;
      case "grid":           return <GridForm data={data as GridData} onChange={setData} />;
      case "stats":          return <StatsForm data={data as StatsData} onChange={setData} />;
      case "process":        return <ProcessForm data={data as ProcessData} onChange={setData} />;
      case "contact":        return <ContactForm data={data as ContactData} onChange={setData} />;
      case "about_us":       return <AboutUsForm data={data as AboutUsData} onChange={setData} />;
      case "map":            return <MapForm data={data as MapData} onChange={setData} />;
      case "cta":            return <CtaForm data={data as CtaData} onChange={setData} />;
      case "brand_marquee":  return <BrandMarqueeForm data={data as BrandMarqueeData} onChange={setData} />;
      default:               return <p className="text-gray-400 text-sm">Bu blok türü için form desteklenmiyor.</p>;
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedPages.length === 0) {
      alert("En az bir sayfa seçmelisiniz.");
      return;
    }
    startTransition(async () => {
      await updatePageBlock(block.id, data);
      await updatePageBlockPages(block.id, selectedPages);
      router.push(`/admin/pages/${page}`);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3">
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Blok türü</p>
        <p className="text-white font-medium">{BLOCK_LABELS[block.type] ?? block.type}</p>
      </div>

      {/* Pages selector */}
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Bu blok hangi sayfalarda görünecek?</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {PAGES.map((pg) => {
            const checked = selectedPages.includes(pg.key);
            return (
              <label
                key={pg.key}
                className={`flex items-center gap-2.5 cursor-pointer rounded-lg border px-3 py-2 transition-colors ${
                  checked
                    ? "border-indigo-500 bg-indigo-500/15 text-white"
                    : "border-white/10 text-gray-400 hover:border-white/25"
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={checked}
                  onChange={() => togglePage(pg.key)}
                />
                <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${checked ? "bg-indigo-500 border-indigo-500" : "border-white/30"}`}>
                  {checked && <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 fill-white"><path d="M1 6l4 4 6-7" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>}
                </span>
                <span className="text-sm">{pg.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      {renderFields()}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
        >
          {pending ? "Kaydediliyor…" : "Kaydet"}
        </button>
        <a
          href={`/admin/pages/${page}`}
          className="text-sm text-gray-400 hover:text-white px-4 py-2 rounded-lg border border-white/10 hover:border-white/30 transition-colors"
        >
          İptal
        </a>
      </div>
    </form>
  );
}
