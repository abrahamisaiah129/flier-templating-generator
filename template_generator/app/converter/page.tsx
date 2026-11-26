import { Card } from "../../components/ui";

export default function ConverterPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-3xl font-extrabold text-[#1B494E]">SVG to template</h1>
      <p className="mt-2 text-sm text-slate-500">Convert a flyer SVG into a reusable template.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <p className="text-sm font-bold text-slate-700">SVG source</p>
          <div className="mt-4 h-64 rounded-xl border border-dashed border-slate-300 bg-slate-50" />
        </Card>
        <Card className="p-6">
          <p className="text-sm font-bold text-slate-700">Preview</p>
          <div className="mt-4 h-64 rounded-xl bg-slate-100" />
        </Card>
      </div>
    </div>
  );
}
