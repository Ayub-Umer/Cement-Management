export const appConfig = {
  organization: { name: 'Family Cement Transport', shortName: 'FCT' },
  currency: 'USD',
  units: ['Tonnes', 'Kilograms', 'Bags'],
  labels: { dashboard: 'Dashboard', create: 'Create record' },
  colors: { primary: '#1f4d45', secondary: '#d8a32b' },
  featureFlags: { liveMap: false, pdfExport: true, csvExport: true },
} as const

export type Role = 'Owner' | 'Administrator' | 'Dispatcher' | 'Fleet Manager' | 'Accountant' | 'Mechanic' | 'Driver'

export const roles: Role[] = ['Owner', 'Administrator', 'Dispatcher', 'Fleet Manager', 'Accountant', 'Mechanic', 'Driver']
