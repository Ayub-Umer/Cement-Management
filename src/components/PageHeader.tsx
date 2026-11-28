import { Plus, Download } from 'lucide-react'

interface Props { title: string; description?: string; actionLabel?: string; onAction?: () => void }
export function PageHeader({ title, description, actionLabel, onAction }: Props) {
  return <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div><h1 className="text-2xl font-semibold text-slate-900">{title}</h1>{description && <p className="mt-1 text-sm text-slate-500">{description}</p>}</div>
    {actionLabel && <button onClick={onAction} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#1f4d45] px-4 text-sm font-semibold text-white shadow-sm hover:bg-[#173e37] focus:outline-none focus:ring-2 focus:ring-[#1f4d45] focus:ring-offset-2"><Plus size={17}/>{actionLabel}</button>}
  </div>
}

export function ExportButton({ onClick }: { onClick?: () => void }) {
  return <button onClick={onClick} className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50"><Download size={16}/>Export</button>
}
