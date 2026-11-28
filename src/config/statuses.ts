export const statuses = {
  order: ['Draft','Pending Approval','Approved','Scheduled','Dispatched','In Transit','Delivered','Completed','Cancelled','Rejected'],
  trip: ['Not Started','Loading','Loaded','In Transit','Arrived','Under Unloading','Delivered','Completed','Delayed','Cancelled','Incident'],
  vehicle: ['Available','Assigned','In Transit','Maintenance','Breakdown','Out of Service','Retired'],
  pod: ['Pending','Submitted','Under Review','Approved','Rejected','Resubmitted'],
  invoice: ['Draft','Pending','Sent','Partially Paid','Paid','Overdue','Cancelled','Voided'],
  incident: ['Reported','Under Investigation','Resolved','Closed','Reopened'],
  ticket: ['Pending','First Weighing','Second Weighing','Completed','Reconciled','Rejected'],
} as const
