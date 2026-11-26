import { Card, Input } from "../../components/ui";

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-[#1B494E]">Property history</h1>
          <p className="mt-2 text-sm text-slate-500">Saved listings and generated kits.</p>
        </div>
        <Input aria-label="Search properties" placeholder="Search properties" className="w-64" />
      </div>
      <Card variant="dashed" className="mt-8 p-12 text-center">
        <p className="font-bold text-slate-700">No properties yet</p>
        <p className="mt-1 text-sm text-slate-500">Saved properties will appear here.</p>
      </Card>
    </div>
  );
}
