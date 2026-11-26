import { Card, Input, Textarea } from "../../components/ui";

export default function NewPropertyPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-[#1B494E]">New property</h1>
        <p className="mt-2 text-sm text-slate-500">Add listing details and property images.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <Card className="space-y-4 p-6">
          <div>
            <label className="text-xs font-bold text-slate-700">Property brief</label>
            <Textarea rows={8} placeholder="Paste the property brief..." className="mt-2" />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Listing link</label>
            <Input placeholder="https://" className="mt-2" />
          </div>
        </Card>
        <Card variant="dashed" className="p-6 text-center">
          <div className="mx-auto h-24 rounded-xl bg-slate-100" />
          <p className="mt-4 text-sm font-bold text-slate-700">Property images</p>
          <p className="mt-1 text-xs text-slate-500">Upload area</p>
        </Card>
      </div>
    </div>
  );
}
