import { useMemo, useState } from 'react'
import { BrowserRouter, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { LayoutDashboard, ClipboardList, Truck, CarFront, UserRound, Building2, Scale, Boxes, ReceiptText, WalletCards, TriangleAlert, ChartNoAxesCombined, Bell, Settings, ShieldCheck, Menu, X, Search, ChevronRight, MapPin, Gauge, Users, Wrench, Fuel } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { ModulePage } from './components/ModulePage'
import { roles, type Role } from './config/appConfig'
import { loadState } from './state/store'

const navItems: {label:string; path:string; icon:LucideIcon}[] = [
  {label:'Dashboard',path:'/dashboard',icon:LayoutDashboard},
  {label:'Trips',path:'/trips',icon:Truck},
  {label:'Trucks',path:'/fleet',icon:CarFront},
  {label:'Drivers',path:'/drivers',icon:UserRound},
  {label:'Maintenance',path:'/maintenance',icon:Wrench},
  {label:'Fuel & Expenses',path:'/expenses',icon:Fuel},
  {label:'Orders',path:'/orders',icon:ClipboardList},
  {label:'Customers',path:'/customers',icon:Building2},
  {label:'Proof of Delivery',path:'/pod',icon:ReceiptText},
  {label:'Reports',path:'/reports',icon:ChartNoAxesCombined},
  {label:'Notifications',path:'/notifications',icon:Bell},
  {label:'Administration',path:'/administration',icon:Settings},
  {label:'Audit Trail',path:'/audit',icon:ShieldCheck},
]

function Dashboard() {
  const state = useMemo(() => loadState(), [])
  const kpis = [
    ['Today\'s trips','trips',Truck],['Active trips','trips',Gauge],['Available trucks','vehicles',CarFront],['Trucks on the road','trips',MapPin],['Available drivers','drivers',Users],['Maintenance due','vehicles',Wrench],['Fuel activity','payments',Fuel],['Operating expenses','invoices',WalletCards]
  ] as const
  return <>
    <div className="mb-6"><h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1><p className="mt-1 text-sm text-slate-500">Operational overview and performance</p></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map(([label,key,Icon]) => { const count = Array.isArray(state[key]) ? state[key].length : 0; return <div key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-start justify-between"><div><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-2 text-3xl font-semibold text-slate-900">{count}</p></div><div className="rounded-lg bg-[#eef5f3] p-2.5 text-[#1f4d45]"><Icon size={19}/></div></div></div> })}
    </div>
    <div className="mt-6 grid gap-6 xl:grid-cols-3">
      <div className="rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2"><div className="mb-5 flex items-center justify-between"><h2 className="font-semibold text-slate-900">Delivery performance</h2><span className="text-xs text-slate-400">No period selected</span></div><div className="flex h-56 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 text-sm text-slate-400">Delivery trend chart will appear when data is available</div></div>
      <div className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-semibold text-slate-900">Alerts and exceptions</h2><div className="mt-5 flex h-44 flex-col items-center justify-center text-center"><div className="rounded-full bg-slate-100 p-3 text-slate-400"><Bell size={20}/></div><p className="mt-3 text-sm font-medium text-slate-700">No active alerts</p><p className="mt-1 text-xs text-slate-400">Exceptions will appear here</p></div></div>
    </div>
    <div className="mt-6 grid gap-6 lg:grid-cols-2"><section className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-semibold">Recent activity</h2><p className="mt-12 text-center text-sm text-slate-400">No recent activity</p></section><section className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-semibold">Financial activity</h2><p className="mt-12 text-center text-sm text-slate-400">No financial activity</p></section></div>
  </>
}

function AppShell() {
  const [sidebarOpen,setSidebarOpen] = useState(false)
  const [role,setRole] = useState<Role>('Owner')
  const location = useLocation()
  const current = navItems.find(n => location.pathname.startsWith(n.path))
  return <div className="min-h-screen bg-[#f8fafc]">
    {sidebarOpen && <button aria-label="Close menu" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"/>}
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${sidebarOpen?'translate-x-0':'-translate-x-full'}`}>
      <div className="flex h-16 items-center justify-between px-5"><div className="flex items-center gap-3"><div className="flex size-9 items-center justify-center rounded-lg bg-[#1f4d45] text-sm font-bold text-white">FCT</div><div><p className="font-semibold text-slate-900">Family Cement</p><p className="text-[11px] text-slate-400">Transport Fleet</p></div></div><button onClick={() => setSidebarOpen(false)} className="lg:hidden"><X size={20}/></button></div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">{navItems.map(({label,path,icon:Icon}) => <NavLink key={path} to={path} onClick={() => setSidebarOpen(false)} className={({isActive}) => `flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium ${isActive?'bg-[#edf4f2] text-[#1f4d45]':'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}><Icon size={17}/>{label}</NavLink>)}</nav>
      <div className="border-t border-slate-200 p-4"><div className="rounded-lg bg-slate-50 p-3"><p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Active role</p><select value={role} onChange={e=>setRole(e.target.value as Role)} className="mt-1 w-full border-0 bg-transparent text-sm font-semibold text-slate-700 outline-none">{roles.map(r => <option key={r}>{r}</option>)}</select></div></div>
    </aside>
    <div className="lg:pl-64"><header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6"><div className="flex items-center gap-3"><button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"><Menu size={20}/></button><div className="hidden items-center gap-2 text-sm sm:flex"><span className="text-slate-400">Operations</span><ChevronRight size={14}/><span className="font-medium text-slate-700">{current?.label ?? 'Dashboard'}</span></div></div><div className="flex items-center gap-2"><button className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50" aria-label="Search"><Search size={17}/></button><NavLink to="/notifications" className="relative flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50" aria-label="Notifications"><Bell size={17}/></NavLink><div className="ml-1 flex size-9 items-center justify-center rounded-full bg-[#dcebe7] text-xs font-bold text-[#1f4d45]">OF</div></div></header>
    <main className="p-4 sm:p-6 lg:p-8">{<Routes>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/orders" element={<ModulePage title="Orders" description="Manage customer orders and dispatch approvals" icon={ClipboardList} actionLabel="Create order" fields={['Order number','Customer','Purchase/reference number','Loading plant','Destination','Cement type','Cement grade','Transport','Quantity','Unit','Requested date','Scheduled date','Priority','Delivery instructions','Remarks']}/>}/>
      <Route path="/trips" element={<ModulePage title="Trips" description="Assign your trucks and drivers to cement haul trips" icon={Truck} actionLabel="Create trip" fields={['Trip number','Order','Driver','Truck','Origin/loading location','Destination','Departure date and time','Estimated arrival','Expected quantity','Loading quantity','Delivered quantity','GPS or tracking reference','Remarks']}/>}/>
      <Route path="/fleet" element={<ModulePage title="Trucks" description="Manage your owned trucks, registration, assignments, and maintenance" icon={CarFront} actionLabel="Add truck" fields={['Fleet number','Registration number','Truck type','Capacity','Assigned driver','Status','Last maintenance','Next maintenance','Insurance expiry','License expiry','Fuel type','Current location','Operating cost','Attachments','Remarks']}/>}/>
      <Route path="/drivers" element={<ModulePage title="Drivers" description="Licenses, assignments, attendance, and performance" icon={UserRound} actionLabel="Add driver" fields={['Employee number','Full name','Phone number','Email','Address','License number','License category','License expiry','Medical certificate expiry','Employment date','Status','Emergency contact','Remarks']}/>}/>
      <Route path="/customers" element={<ModulePage title="Customers" description="Customer accounts, locations, and billing terms" icon={Building2} actionLabel="Add customer" fields={['Customer code','Company name','Contact person','Email','Phone','Address','Billing address','Tax or account number','Credit limit','Payment terms','Status','Remarks']}/>}/>
      <Route path="/weighbridge" element={<ModulePage title="Weighbridge" description="Loading tickets, weighing, variance, and reconciliation" icon={Scale} actionLabel="Create ticket" fields={['Ticket number','Trip','Vehicle','Driver','Customer','Cement type','First weight','Second weight','Tare weight','Gross weight','Net weight','Loading time','Exit time','Seal number','Remarks']}/>}/>
      <Route path="/inventory" element={<ModulePage title="Inventory" description="Stock, batches, movements, and product levels" icon={Boxes} actionLabel="Add stock item" fields={['Product','Cement type','Cement grade','Packaging type','Batch number','Plant','Storage location','Opening stock','Current stock','Reserved stock','Minimum level','Maximum level','Unit']}/>}/>
      <Route path="/routes" element={<ModulePage title="Routes" description="Route definitions and tracking configuration" icon={MapPin} actionLabel="Create route" fields={['Route name','Origin','Destination','Stops','Distance','Estimated duration','Toll points','Restricted roads','Route instructions','Active status']}/>}/>
      <Route path="/pod" element={<ModulePage title="Proof of Delivery" description="Delivery receipts, signatures, photos, and reviews" icon={ReceiptText} actionLabel="Create POD" fields={['POD number','Trip','Recipient name','Recipient role','Signature','Delivery date and time','Quantity received','Quantity accepted','Quantity rejected','Variance reason','Comments','Seal condition','GPS or location reference','Documents']}/>}/>
      <Route path="/finance" element={<ModulePage title="Finance" description="Invoices, payments, receivables, and operating expenses" icon={WalletCards} actionLabel="Create invoice" fields={['Invoice number','Customer','Order','Trip','Freight charge','Loading charge','Additional charges','Discount','Tax','Currency','Due date','Status']}/>}/>
      <Route path="/incidents" element={<ModulePage title="Incidents" description="Operational exceptions and incident investigations" icon={TriangleAlert} actionLabel="Report incident" fields={['Incident number','Trip','Vehicle','Driver','Incident type','Severity','Date and time','Location','Description','Damage','Injuries','Witnesses','Responsible person','Status','Resolution']}/>}/>
      <Route path="/reports" element={<ModulePage title="Reports" description="Operational and financial reports with export support" icon={ChartNoAxesCombined} actionLabel="Generate report" fields={['Report type','Date from','Date to','Location','Vehicle','Driver','Customer','Plant','Status']}/>}/>
      <Route path="/notifications" element={<ModulePage title="Notifications" description="System alerts and workflow notifications" icon={Bell} actionLabel="Create notification" fields={['Notification type','Recipient','Subject','Message','Priority','Read status']}/>}/>
      <Route path="/administration" element={<ModulePage title="Administration" description="Organization settings, users, roles, and configurations" icon={Settings} actionLabel="Add setting" fields={['Setting category','Name','Value','Description','Status']}/>}/>
      <Route path="/audit" element={<ModulePage title="Audit Trail" description="Searchable system and data change history" icon={ShieldCheck} actionLabel="Export audit log" fields={['Event ID','Timestamp','User','Module','Record ID','Action','Previous value','New value','IP address or device','Remarks']}/>}/>
      <Route path="*" element={<Navigate to="/dashboard" replace/>}/>
    </Routes>}</main></div>
  </div>
}

export default function App(){return <BrowserRouter><AppShell/></BrowserRouter>}
