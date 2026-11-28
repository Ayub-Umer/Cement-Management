import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { PageHeader } from './PageHeader'
import { EmptyState } from './EmptyState'

interface Props { title: string; description: string; icon: LucideIcon; actionLabel: string; fields: string[] }
export function ModulePage({ title, description, icon, actionLabel, fields }: Props) {
  const [open, setOpen] = useState(false)
  const [values, setValues] = useState<Record<string,string>>({})
  const submit = (e: React.FormEvent) => { e.preventDefault(); setOpen(false); setValues({}) }

  return <>
    <PageHeader title={title} description={description} actionLabel={actionLabel} onAction={() => setOpen(true)} />
    <div className="mb-4 flex flex-col gap-3 sm:flex-row">
      <label className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17}/><input className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none focus:border-[#1f4d45] focus:ring-2 focus:ring-[#1f4d45]/10" placeholder={`Search ${title.toLowerCase()}...`} /></label>
      <button className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700"><SlidersHorizontal size={16}/>Filters</button>
    </div>
    <EmptyState icon={icon} title={`No ${title.toLowerCase()} records`} description="There are no records yet. Create the first record to begin." actionLabel={actionLabel} onAction={() => setOpen(true)} />

    {open && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" role="dialog" aria-modal="true" aria-label={`Create ${title}`}>
      <form onSubmit={submit} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4"><div><h2 className="font-semibold text-slate-900">Create {title.slice(0,-1).toLowerCase()}</h2><p className="text-xs text-slate-500">All fields are initially empty</p></div><button type="button" onClick={() => setOpen(false)} className="rounded-md p-2 text-slate-400 hover:bg-slate-100" aria-label="Close"><X size={18}/></button></div>
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          {fields.map(field => <label key={field} className="text-sm font-medium text-slate-700">{field}<input value={values[field] ?? ''} onChange={e => setValues(v => ({...v,[field]:e.target.value}))} className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 px-3 font-normal outline-none focus:border-[#1f4d45] focus:ring-2 focus:ring-[#1f4d45]/10" /></label>)}
        </div>
        <div className="sticky bottom-0 flex justify-end gap-3 border-t border-slate-200 bg-white px-5 py-4"><button type="button" onClick={() => setOpen(false)} className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-medium">Cancel</button><button type="submit" className="h-10 rounded-lg bg-[#1f4d45] px-4 text-sm font-semibold text-white">Save record</button></div>
      </form>
    </div>}
  </>
}
