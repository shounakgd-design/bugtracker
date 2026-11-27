
import { useEffect, useState } from 'react'
import { getBugs, updateBug, updateBugStatus } from './api/bugs'
import { RefreshCw, Bug, ArrowRight } from 'lucide-react'

const STATUSES = [
  'OPEN',
  'IN_PROGRESS',
  'RESOLVED',
  'CLOSED',
]

const PRIORITY_COLORS = {
  LOW: 'bg-slate-500/15 text-slate-400',
  MEDIUM: 'bg-blue-500/15 text-blue-400',
  HIGH: 'bg-orange-500/15 text-orange-400',
  CRITICAL: 'bg-red-500/15 text-red-400',
}

export default function KanbanBoard({ role }) {
  const [bugs, setBugs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const normalizedRole = String(role || '').toUpperCase()

  const loadBugs = async () => {
    try {
      setError('')
      const data = await getBugs()
      setBugs(Array.isArray(data) ? data : [])
    } catch (err) {
      setError('Unable to load bugs. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBugs()
  }, [])

  const changeStatus = async (bug, newStatus) => {
    try {
      setError('')

      if (normalizedRole === 'DEVELOPER') {
        await updateBugStatus(bug.id, newStatus)
      } else {
        await updateBug(
          bug.id,
          bug.title,
          bug.description,
          newStatus,
          bug.priority
        )
      }

      await loadBugs()
    } catch (err) {
      setError('Could not update bug status. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="text-slate-400 p-6">
        Loading Kanban Board...
      </div>
    )
  }

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Kanban Board
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Track bugs according to their current status.
          </p>
        </div>

        <button
          onClick={() => {
            setLoading(true)
            loadBugs()
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 p-3 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

        {STATUSES.map((status) => {
          const columnBugs = bugs.filter(
            (bug) => bug.status === status
          )

          return (
            <div
              key={status}
              className="bg-slate-900 border border-slate-800 rounded-xl p-4 min-h-72"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-200">
                  {status.replace('_', ' ')}
                </h3>

                <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded-full">
                  {columnBugs.length}
                </span>
              </div>

              <div className="space-y-3">

                {columnBugs.map((bug) => (
                  <div
                    key={bug.id}
                    className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-white">
                        {bug.title}
                      </h4>
                      <Bug size={16} className="text-indigo-400 shrink-0" />
                    </div>

                    <p className="text-xs text-slate-400 line-clamp-3">
                      {bug.description || 'No description provided.'}
                    </p>

                    <span className={`inline-block text-xs px-2 py-1 rounded-md ${
                      PRIORITY_COLORS[bug.priority] || PRIORITY_COLORS.MEDIUM
                    }`}>
                      {bug.priority || 'MEDIUM'}
                    </span>

                    <div className="text-xs text-slate-500 space-y-1">
                      <p>
                        Project: {bug.project?.name || 'Not available'}
                      </p>
                      <p>
                        Assigned: {bug.assignedTo?.name || bug.assignedTo?.email || 'Unassigned'}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-800">
                      <label className="text-xs text-slate-400 block mb-2">
                        Change status
                      </label>

                      <select
                        value={bug.status}
                        onChange={(e) => changeStatus(bug, e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-slate-200"
                      >
                        {STATUSES.map((option) => (
                          <option key={option} value={option}>
                            {option.replace('_', ' ')}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}

                {columnBugs.length === 0 && (
                  <div className="text-center text-xs text-slate-500 py-8">
                    No bugs in this column
                  </div>
                )}

              </div>
            </div>
          )
        })}

      </div>
    </div>
  )
}
