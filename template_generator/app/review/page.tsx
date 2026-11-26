import { Card } from "../../components/ui";

export default function ReviewPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-3xl font-extrabold text-[#1B494E]">Review property</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <p className="font-bold text-slate-700">Listing details</p>
          <div className="mt-4 space-y-3">
            {[120, 90, 150, 110].map((width) => (
              <div key={width} className="h-3 rounded bg-slate-100" style={{ width }} />
            ))}
          </div>
        </Card>
        <section className="aspect-[4/5] rounded-2xl bg-slate-100" />
      </div>
    </div>
  );
}
