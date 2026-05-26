"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import { useState } from "react";
import StarterKit from "@tiptap/starter-kit";
import TiptapImage from "@tiptap/extension-image";
import TiptapLink from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import Typography from "@tiptap/extension-typography";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough, Code, Code2,
  Heading1, Heading2, Heading3, List, ListOrdered, Quote,
  AlignLeft, AlignCenter, AlignRight, Minus, Link2, ImageIcon,
  Undo, Redo,
} from "lucide-react";

type Props = {
  name: string;
  initialValue?: string;
};

const btn = (active?: boolean) =>
  `p-1.5 rounded transition-colors ${
    active
      ? "bg-[var(--accent)]/20 text-[var(--accent)]"
      : "text-gray-400 hover:text-white hover:bg-white/5"
  }`;

export default function TiptapEditor({ name, initialValue = "" }: Props) {
  const [html, setHtml] = useState(initialValue);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      Underline,
      Typography,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      TiptapImage.configure({ HTMLAttributes: { class: "rounded-lg max-w-full" } }),
      TiptapLink.configure({
        openOnClick: false,
        HTMLAttributes: { class: "underline text-[var(--accent)]" },
      }),
      Placeholder.configure({ placeholder: "Yazmaya başlayın…" }),
    ],
    content: initialValue,
    onUpdate({ editor }) {
      setHtml(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: [
          "min-h-[420px] px-6 py-5 focus:outline-none text-white text-sm leading-7",
          "[&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mt-6 [&_h1]:mb-3",
          "[&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mt-5 [&_h2]:mb-2",
          "[&_h3]:text-base [&_h3]:font-semibold [&_h3]:mt-4 [&_h3]:mb-2",
          "[&_p]:mb-3",
          "[&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-3 [&_ul_li]:mb-1",
          "[&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-3 [&_ol_li]:mb-1",
          "[&_blockquote]:border-l-4 [&_blockquote]:border-[var(--accent)] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-400 [&_blockquote]:my-4",
          "[&_pre]:bg-black [&_pre]:rounded-lg [&_pre]:p-4 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:text-xs",
          "[&_code]:bg-white/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs",
          "[&_pre_code]:bg-transparent [&_pre_code]:px-0 [&_pre_code]:py-0",
          "[&_hr]:border-white/10 [&_hr]:my-6",
          "[&_a]:underline [&_a]:text-[var(--accent)]",
          "[&_img]:rounded-lg [&_img]:max-w-full [&_img]:my-3",
          "[&_.is-editor-empty_p:first-child:before]:content-[attr(data-placeholder)] [&_.is-editor-empty_p:first-child:before]:text-gray-600 [&_.is-editor-empty_p:first-child:before]:float-left [&_.is-editor-empty_p:first-child:before]:pointer-events-none",
        ].join(" "),
      },
    },
  });

  function addImage() {
    const url = window.prompt("Görsel URL'si girin:");
    if (url) editor?.chain().focus().setImage({ src: url }).run();
  }

  function setLink() {
    const prev = editor?.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link URL'si:", prev ?? "https://");
    if (url === null) return;
    if (url === "") {
      editor?.chain().focus().extendMarkRange("link").unsetLink().run();
    } else {
      editor?.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    }
  }

  return (
    <div className="bg-[#0f1117] border border-white/10 rounded-xl overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-0.5 px-3 py-2 border-b border-white/10 bg-[#13151f]">
        <button type="button" onClick={() => editor?.chain().focus().undo().run()} className={btn()} title="Geri al"><Undo size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().redo().run()} className={btn()} title="Yinele"><Redo size={15} /></button>
        <Divider />
        <button type="button" onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()} className={btn(editor?.isActive("heading", { level: 1 }))} title="Başlık 1"><Heading1 size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} className={btn(editor?.isActive("heading", { level: 2 }))} title="Başlık 2"><Heading2 size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()} className={btn(editor?.isActive("heading", { level: 3 }))} title="Başlık 3"><Heading3 size={15} /></button>
        <Divider />
        <button type="button" onClick={() => editor?.chain().focus().toggleBold().run()} className={btn(editor?.isActive("bold"))} title="Kalın"><Bold size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().toggleItalic().run()} className={btn(editor?.isActive("italic"))} title="İtalik"><Italic size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().toggleUnderline().run()} className={btn(editor?.isActive("underline"))} title="Altı çizili"><UnderlineIcon size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().toggleStrike().run()} className={btn(editor?.isActive("strike"))} title="Üstü çizili"><Strikethrough size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().toggleCode().run()} className={btn(editor?.isActive("code"))} title="Satır içi kod"><Code size={15} /></button>
        <Divider />
        <button type="button" onClick={() => editor?.chain().focus().setTextAlign("left").run()} className={btn(editor?.isActive({ textAlign: "left" }))} title="Sola hizala"><AlignLeft size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().setTextAlign("center").run()} className={btn(editor?.isActive({ textAlign: "center" }))} title="Ortala"><AlignCenter size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().setTextAlign("right").run()} className={btn(editor?.isActive({ textAlign: "right" }))} title="Sağa hizala"><AlignRight size={15} /></button>
        <Divider />
        <button type="button" onClick={() => editor?.chain().focus().toggleBulletList().run()} className={btn(editor?.isActive("bulletList"))} title="Madde listesi"><List size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().toggleOrderedList().run()} className={btn(editor?.isActive("orderedList"))} title="Numaralı liste"><ListOrdered size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().toggleBlockquote().run()} className={btn(editor?.isActive("blockquote"))} title="Alıntı"><Quote size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().toggleCodeBlock().run()} className={btn(editor?.isActive("codeBlock"))} title="Kod bloğu"><Code2 size={15} /></button>
        <Divider />
        <button type="button" onClick={setLink} className={btn(editor?.isActive("link"))} title="Link ekle"><Link2 size={15} /></button>
        <button type="button" onClick={addImage} className={btn()} title="Görsel ekle"><ImageIcon size={15} /></button>
        <button type="button" onClick={() => editor?.chain().focus().setHorizontalRule().run()} className={btn()} title="Yatay çizgi"><Minus size={15} /></button>
      </div>

      {/* Editable area */}
      <EditorContent editor={editor} />

      {/* Hidden input carries HTML value in FormData */}
      <input type="hidden" name={name} value={html} readOnly />
    </div>
  );
}

function Divider() {
  return <span className="w-px bg-white/10 mx-1 self-stretch" />;
}
