"use client";

import { useState } from "react";
import { Category } from "@prisma/client";
import { Layers, Plus, Edit, X } from "lucide-react";
import CategoryForm from "@/components/admin/CategoryForm";
import DeleteCategoryButton from "@/components/admin/DeleteCategoryButton";

interface CategoriesClientProps {
  categories: (Category & { _count: { products: number } })[];
}

export default function CategoriesClient({ categories }: CategoriesClientProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-gray-900 uppercase">
            Kategori <span className="italic text-sky-700">Yönetimi.</span>
          </h1>
          <p className="text-gray-900 mt-2 font-bold text-lg uppercase tracking-tight">
            Koleksiyonunuzdaki kategorileri buradan düzenleyebilirsiniz.
          </p>
        </div>
        <button
          onClick={() => { setShowAddForm(true); setEditingCategory(null); }}
          className="px-8 py-5 bg-gray-900 text-white rounded-xl font-black tracking-widest hover:bg-sky-700 transition-all flex items-center gap-3 shadow-2xl uppercase text-xs"
        >
          <Plus className="w-5 h-5" /> YENİ KATEGORİ EKLE
        </button>
      </div>

      {/* Add Form Panel */}
      {showAddForm && !editingCategory && (
        <div className="bg-white p-8 rounded-3xl border-2 border-sky-200 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-[0.2em]">Yeni Kategori Ekle</h2>
            <button
              onClick={() => setShowAddForm(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-all"
            >
              <X className="w-5 h-5 text-slate-700" />
            </button>
          </div>
          <CategoryForm onClose={() => setShowAddForm(false)} />
        </div>
      )}

      {/* Edit Form Panel */}
      {editingCategory && (
        <div className="bg-white p-8 rounded-3xl border-2 border-blue-200 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[11px] font-black text-gray-900 uppercase tracking-[0.2em]">
              Kategoriyi Düzenle: <span className="text-sky-700">{editingCategory.name}</span>
            </h2>
            <button
              onClick={() => setEditingCategory(null)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-all"
            >
              <X className="w-5 h-5 text-slate-700" />
            </button>
          </div>
          <CategoryForm initialData={editingCategory} onClose={() => setEditingCategory(null)} />
        </div>
      )}

      {/* Categories Table */}
      <div className="bg-white rounded-3xl border-2 border-gray-100 shadow-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-900 border-b border-gray-800 text-[11px] font-black text-sky-500 uppercase tracking-[0.2em]">
            <tr>
              <th className="px-8 py-6">Kategori</th>
              <th className="px-8 py-6">Slug</th>
              <th className="px-8 py-6">Açıklama</th>
              <th className="px-8 py-6 text-center">Ürün Sayısı</th>
              <th className="px-8 py-6 text-right">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-gray-50">
            {categories.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center text-gray-900 font-bold uppercase tracking-widest">
                  <Layers className="w-12 h-12 mx-auto mb-4 text-sky-500" />
                  <p>Henüz kategori eklenmemiş.</p>
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category.id} className="hover:bg-sky-50/30 transition-colors group">
                  <td className="px-8 py-6">
                    <p className="font-black text-gray-900 text-base tracking-tight uppercase">{category.name}</p>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs text-sky-700 font-bold tracking-widest">/{category.slug}</span>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-sm text-slate-700 font-medium max-w-xs truncate">
                      {category.description || <span className="italic text-slate-500">—</span>}
                    </p>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="px-4 py-1.5 bg-gray-900 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-md">
                      {category._count.products} ürün
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                      <button
                        onClick={() => { setEditingCategory(category); setShowAddForm(false); }}
                        className="p-3 bg-white border-2 border-gray-100 hover:border-blue-500 hover:text-blue-600 text-gray-900 rounded-xl transition-all shadow-sm"
                        title="Düzenle"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <DeleteCategoryButton id={category.id} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
