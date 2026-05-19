import { useState, useEffect } from 'react'

const LOG_KEY = 'cc_audit_logs'

export function addAuditLog(action, target, details) {
  const logs = JSON.parse(localStorage.getItem(LOG_KEY) || '[]')
  const user = (() => {
    try { return JSON.parse(localStorage.getItem('user')) } catch { return null }
  })()
  logs.unshift({
    id: Date.now(),
    timestamp: new Date().toISOString(),
    action,
    target,
    details,
    user: user?.name || 'Unknown',
  })
  localStorage.setItem(LOG_KEY, JSON.stringify(logs.slice(0, 100)))
}

export default function AuditLogs() {
  const [logs, setLogs]     = useState([])
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(LOG_KEY) || '[]')
    setLogs(stored)
  }, [])

  const filteredLogs = filter === 'All' ? logs : logs.filter(l => l.action === filter)

  const actionStyle = (action) => {
    if (action === 'ADD')    return 'bg-green-100 text-green-700'
    if (action === 'EDIT')   return 'bg-blue-100 text-blue-700'
    if (action === 'DELETE') return 'bg-red-100 text-red-600'
    return 'bg-gray-100 text-gray-600'
  }

  const clearLogs = () => {
    if (window.confirm('Clear all audit logs? This cannot be undone.')) {
      localStorage.removeItem(LOG_KEY)
      setLogs([])
    }
  }

  const formatTime = (iso) => {
    const d = new Date(iso)
    return d.toLocaleDateString('en-PH', {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    })
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-eatery-dark text-3xl font-bold">Audit Logs</h1>
          <p className="text-eatery-brown/60 font-body text-sm mt-1">
            Track admin actions — add, edit, and delete events
          </p>
        </div>
        {logs.length > 0 && (
          <button
            onClick={clearLogs}
            className="px-4 py-2 rounded-lg border border-eatery-red/40 text-eatery-red text-sm font-body font-medium hover:bg-eatery-red hover:text-white transition-all"
          >
            Clear All Logs
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-5 flex-wrap items-center">
        {['All', 'ADD', 'EDIT', 'DELETE'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-all ${
              filter === f
                ? 'bg-eatery-dark text-eatery-cream'
                : 'bg-white text-eatery-brown border border-eatery-gold/20 hover:bg-eatery-light'
            }`}
          >
            {f}
          </button>
        ))}
        <span className="ml-auto font-body text-eatery-brown/60 text-sm">
          {filteredLogs.length} entries
        </span>
      </div>

      {/* Log table */}
      <div className="card overflow-hidden p-0">
        {filteredLogs.length === 0 ? (
          <div className="text-center py-16 px-4">
            <div className="text-4xl mb-4">📋</div>
            <p className="font-display text-eatery-dark text-xl font-semibold mb-2">No logs yet</p>
            <p className="font-body text-eatery-brown/60 text-sm">
              Admin actions (add, edit, delete) will appear here once recorded.
            </p>
            <p className="font-body text-eatery-brown/40 text-xs mt-2">
              Logs are stored in your browser's localStorage.
            </p>
          </div>
        ) : (
          <div>
            {/* Table header */}
            <div className="grid grid-cols-[80px_1fr_100px_100px_160px] gap-4 px-5 py-3 bg-eatery-light border-b-2 border-eatery-gold/20">
              {['Action', 'Details', 'Target', 'User', 'Time'].map(h => (
                <span key={h} className="text-[10px] font-bold uppercase tracking-widest text-eatery-brown/70">{h}</span>
              ))}
            </div>
            <div className="divide-y divide-eatery-light">
              {filteredLogs.map(log => (
                <div
                  key={log.id}
                  className="grid grid-cols-[80px_1fr_100px_100px_160px] gap-4 px-5 py-3.5 hover:bg-eatery-cream transition-colors items-center"
                >
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold font-body text-center ${actionStyle(log.action)}`}>
                    {log.action}
                  </span>
                  <p className="font-body text-eatery-dark text-sm font-medium">{log.details}</p>
                  <span className="font-body text-eatery-brown/70 text-xs bg-eatery-light px-2 py-1 rounded-md truncate">
                    {log.target}
                  </span>
                  <span className="font-body text-eatery-brown text-xs truncate">{log.user}</span>
                  <span className="font-body text-eatery-brown/60 text-xs">{formatTime(log.timestamp)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 p-4 bg-eatery-light rounded-xl">
        <p className="font-body text-eatery-brown/70 text-xs leading-relaxed">
          ℹ️ <strong>Note:</strong> Audit logs are stored in your browser's localStorage. They persist on this device/browser but are not synced to the server. To integrate server-side logging, extend the backend with a dedicated log collection.
        </p>
      </div>
    </div>
  )
}
