import type { TextareaHTMLAttributes } from "react";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className = "", ...props }: TextareaProps) {
  return (
    <textarea
      className={`w-full resize-none rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-[#1B494E] focus:ring-2 focus:ring-[#1B494E]/10 ${className}`}
      {...props}
    />
  );
}
