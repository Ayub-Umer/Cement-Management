export type CollectionName = 'orders' | 'trips' | 'vehicles' | 'trailers' | 'drivers' | 'customers' | 'locations' | 'tickets' | 'inventory' | 'routes' | 'pods' | 'invoices' | 'payments' | 'incidents' | 'notifications' | 'audit'

export type RecordMap = Record<CollectionName, unknown[]>

const emptyState: RecordMap = {
  orders: [], trips: [], vehicles: [], trailers: [], drivers: [], customers: [], locations: [], tickets: [], inventory: [], routes: [], pods: [], invoices: [], payments: [], incidents: [], notifications: [], audit: [],
}

export function loadState(): RecordMap {
  try {
    const saved = localStorage.getItem('cement-haul-state')
    return saved ? { ...emptyState, ...JSON.parse(saved) } : emptyState
  } catch {
    return emptyState
  }
}

export function saveState(state: RecordMap) {
  localStorage.setItem('cement-haul-state', JSON.stringify(state))
}

export function clearState() {
  localStorage.removeItem('cement-haul-state')
}
