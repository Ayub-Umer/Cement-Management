import type { Role } from './appConfig'

export type Permission = 'view' | 'create' | 'edit' | 'delete' | 'approve' | 'export' | 'admin'
export type ModuleKey = 'dashboard' | 'orders' | 'trips' | 'fleet' | 'drivers' | 'customers' | 'weighbridge' | 'inventory' | 'routes' | 'pod' | 'finance' | 'incidents' | 'reports' | 'notifications' | 'administration' | 'audit'

const allModules: ModuleKey[] = ['dashboard','orders','trips','fleet','drivers','customers','weighbridge','inventory','routes','pod','finance','incidents','reports','notifications','administration','audit']
const fullAccess = Object.fromEntries(allModules.map(module => [module, ['view','create','edit','delete','approve','export','admin']])) as Record<ModuleKey, Permission[]>
const viewOnly = Object.fromEntries(allModules.map(module => [module, ['view']])) as Record<ModuleKey, Permission[]>

export const permissions: Record<Role, Record<ModuleKey, Permission[]>> = {
  Owner: fullAccess,
  Administrator: fullAccess,
  Dispatcher: { ...viewOnly, orders:['view','create','edit','approve'], trips:['view','create','edit'], fleet:['view','create','edit'], drivers:['view'], customers:['view','create','edit'], pod:['view','create','edit'], incidents:['view','create'], reports:['view','export'], notifications:['view','create','edit'] },
  'Fleet Manager': { ...viewOnly, trips:['view','create','edit'], fleet:['view','create','edit','delete'], drivers:['view','create','edit'], pod:['view','edit'], incidents:['view','create','edit'], maintenance: ['view','create','edit'] as unknown as Permission[] } as unknown as Record<ModuleKey, Permission[]>,
  Accountant: { ...viewOnly, customers:['view','edit'], finance:['view','create','edit','approve','export'], reports:['view','export'], audit:['view','export'] },
  Mechanic: { ...viewOnly, fleet:['view','edit'], trips:['view'], incidents:['view','create','edit'], notifications:['view'] },
  Driver: { dashboard:['view'], orders:['view'], trips:['view','edit'], fleet:['view'], drivers:['view'], customers:['view'], weighbridge:['view'], inventory:['view'], routes:['view'], pod:['view','create','edit'], finance:[], incidents:['view','create'], reports:['view'], notifications:['view'], administration:[], audit:[] },
}

export function can(role: Role, module: ModuleKey, permission: Permission) {
  return permissions[role]?.[module]?.includes(permission) ?? false
}
