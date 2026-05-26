"use client";

import { useRef, useState } from "react";
import { submitContactMessage } from "@/lib/actions/message";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function action(formData: FormData) {
    setStatus("loading");
    setErrorMessage("");
    
    const res = await submitContactMessage(formData);
    
    if (res?.success) {
      setStatus("success");
      formRef.current?.reset();
    } else {
      setStatus("error");
      setErrorMessage(res?.error || "Bir hata oluştu.");
    }
  }

  return (
    <form ref={formRef} action={action} className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="relative group">
          <input required name="name" type="text" className="w-full bg-transparent border-b border-stone-700 py-4 outline-none focus:border-sky-500 transition-colors peer text-white" placeholder=" " />
          <label className="absolute left-0 top-4 text-stone-500 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:font-black peer-focus:tracking-[0.2em] peer-focus:text-sky-500 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">ADINIZ SOYADINIZ</label>
        </div>
        <div className="relative group">
          <input required name="email" type="email" className="w-full bg-transparent border-b border-stone-700 py-4 outline-none focus:border-sky-500 transition-colors peer text-white" placeholder=" " />
          <label className="absolute left-0 top-4 text-stone-500 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:font-black peer-focus:tracking-[0.2em] peer-focus:text-sky-500 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">E-POSTA ADRESİNİZ</label>
        </div>
      </div>
      <div className="relative group">
        <input name="phone" type="tel" className="w-full bg-transparent border-b border-stone-700 py-4 outline-none focus:border-sky-500 transition-colors peer text-white" placeholder=" " />
        <label className="absolute left-0 top-4 text-stone-500 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:font-black peer-focus:tracking-[0.2em] peer-focus:text-sky-500 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">TELEFON NUMARANIZ</label>
      </div>
      <div className="relative group">
        <textarea required name="message" rows={4} className="w-full bg-transparent border-b border-stone-700 py-4 outline-none focus:border-sky-500 transition-colors resize-none peer text-white" placeholder=" "></textarea>
        <label className="absolute left-0 top-4 text-stone-500 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:font-black peer-focus:tracking-[0.2em] peer-focus:text-sky-500 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">MESAJINIZ / PROJE DETAYLARI</label>
      </div>

      {status === "success" && (
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 text-sm">
          Mesajınız başarıyla alınmıştır. En kısa sürede size dönüş yapacağız.
        </div>
      )}
      
      {status === "error" && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
          {errorMessage}
        </div>
      )}

      <button disabled={status === "loading"} className="w-full py-6 rounded-full bg-white text-stone-950 font-black tracking-[0.2em] text-[10px] hover:bg-sky-500 transition-all uppercase disabled:opacity-50 disabled:cursor-not-allowed">
        {status === "loading" ? "GÖNDERİLİYOR..." : "MESAJI GÖNDER"}
      </button>
    </form>
  );
}