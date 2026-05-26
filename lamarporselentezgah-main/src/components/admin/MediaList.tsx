"use client";

import { useState } from "react";
import { Media } from "@prisma/client";
import { Trash2, Edit3, Settings2 } from "lucide-react";
import DeleteMediaButton from "./DeleteMediaButton";
import MediaEditModal from "./MediaEditModal";

interface MediaListProps {
  media: Media[];
}

export default function MediaList({ media }: MediaListProps) {
  const [editingMedia, setEditingMedia] = useState<Media | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {media.map((item) => (
          <div key={item.id} className="group relative aspect-square bg-white rounded-2xl overflow-hidden border-2 border-gray-100 shadow-lg hover:border-sky-500 transition-all">
            <img 
              src={item.url} 
              alt={item.alt || item.name} 
              title={item.title || item.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
              <p className="text-white text-[10px] font-black uppercase tracking-tighter truncate mb-2">{item.name}</p>
              
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-[9px] font-bold text-slate-600">
                  <span>{(item.size / 1024).toFixed(1)} KB</span>
                  <span className="text-sky-500">SEO: {item.alt ? "TAMAM" : "EKSİK"}</span>
                </div>
                
                <div className="flex justify-between items-center pt-2 border-t border-white/10 mt-1">
                  <button 
                    onClick={() => setEditingMedia(item)}
                    className="flex items-center gap-1 text-[10px] font-black text-sky-500 hover:text-sky-500 uppercase tracking-tighter"
                  >
                    <Settings2 className="w-3 h-3" /> SEO
                  </button>
                  <DeleteMediaButton id={item.id} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingMedia && (
        <MediaEditModal 
          media={editingMedia} 
          onClose={() => setEditingMedia(null)} 
        />
      )}
    </>
  );
}
