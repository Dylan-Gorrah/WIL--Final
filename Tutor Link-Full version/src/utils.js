import { MODULES } from './data/modules'
import { C } from './theme'

export const mName = code => MODULES.find(m => m.code === code)?.name || code

export const fDate = str =>
  str ? new Date(str).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'

export function autoFlag(app) {
  if (!app?.reportModules?.length) return null
  for (const code of app.appliedModules) {
    const found = app.reportModules.find(m => m.code === code)
    if (!found || found.mark < 75) return 'fail'
  }
  return 'pass'
}

export function statusColor(status) {
  const map = {
    approved:     { bg: C.greenBg, color: C.green, border: C.greenBd },
    rejected:     { bg: C.redBg,   color: C.red,   border: C.redBd },
    under_review: { bg: C.amberBg, color: C.amber, border: C.amberBd },
    pending:      { bg: '#F1F5F9', color: '#475569', border: '#CBD5E1' },
  }
  return map[status] || map.pending
}

export const statusLabel = s =>
  ({ approved: 'Approved', rejected: 'Rejected', under_review: 'Under Review', pending: 'Pending' }[s] || 'Pending')

export function downloadCSV(rows, filename) {
  const header = Object.keys(rows[0]).join(',')
  const body = rows.map(r => Object.values(r).map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
  const blob = new Blob([header + '\n' + body], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
