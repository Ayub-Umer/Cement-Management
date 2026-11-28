import type { LucideIcon } from 'lucide-react'
import { Plus } from 'lucide-react'

interface Props { icon: LucideIcon; title: string; description: string; actionLabel?: string; onAction?: () => void }
export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }: Props) {
  return <div className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 px-6 py-12 text-center">
    <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-white border border-slate-200 text-slate-500"><Icon size={22}/></div>
    <h3 className="font-semibold text-slate-900">{title}</h3>
    <p className="mt-1 max-w-md text-sm text-slate-500">{description}</p>
    {actionLabel && <button onClick={onAction} className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#1f4d45] px-4 text-sm font-semibold text-white"><Plus size={16}/>{actionLabel}</button>}
  </div>
}
