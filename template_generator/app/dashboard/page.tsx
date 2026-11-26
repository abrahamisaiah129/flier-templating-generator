import { Card } from "../../components/ui";

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <section className="rounded-3xl bg-[#1B494E] p-8 text-white">
        <p className="text-xs font-bold uppercase tracking-wider text-white/70">PropKit</p>
        <h1 className="mt-2 text-3xl font-extrabold">Property marketing dashboard</h1>
        <p className="mt-3 max-w-xl text-sm text-slate-200">Create flyers and marketing kits for property listings.</p>
      </section>
      <div className="grid gap-4 sm:grid-cols-3">
        {[["Properties", "0"], ["Ready", "0"], ["Published", "0"]].map(([label, value]) => (
          <Card key={label} className="p-6">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-black text-[#1B494E]">{value}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
