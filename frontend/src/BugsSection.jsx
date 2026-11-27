
import { useEffect, useState } from 'react'
import {
  getBugs,
  createBug,
  updateBug,
  deleteBug,
  assignBug,
  updateBugStatus,
} from './api/bugs'
import { getProjects } from './api/projects'
import { getComments, addComment } from './api/comments'

const STATUSES = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED']
const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']

function BugsSection({ role }) {
  const canManage = role === 'ADMIN' || role === 'MANAGER'

  const [bugs, setBugs] = useState([])
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  // CREATE / EDIT STATES
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [projectId, setProjectId] = useState('')
  const [priority, setPriority] = useState('MEDIUM')
  const [status, setStatus] = useState('OPEN')
  const [saving, setSaving] = useState(false)

  // ASSIGNMENT STATES
  const [assigningId, setAssigningId] = useState(null)
  const [developerEmail, setDeveloperEmail] = useState('')

  // COMMENT STATES
  const [expandedBugId, setExpandedBugId] = useState(null)
  const [comments, setComments] = useState({})
  const [commentDrafts, setCommentDrafts] = useState({})
  const [commentsLoading, setCommentsLoading] = useState({})
  const [commentSaving, setCommentSaving] = useState({})

  // SEARCH AND FILTER STATES
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [priorityFilter, setPriorityFilter] = useState('ALL')

  const getErrorMessage = (err) =>
    err.response?.data?.message ||
    err.response?.data?.error ||
    'Something went wrong. Please try again.'

  // LOAD BUGS AND PROJECTS
  const loadData = async () => {
    setLoading(true)
    setError('')

    try {
      const bugData = await getBugs()
      setBugs(Array.isArray(bugData) ? bugData : [])

      if (canManage) {
        const projectData = await getProjects()
        setProjects(Array.isArray(projectData) ? projectData : [])
      }
    } catch (err) {
      console.error('BUG FETCH ERROR:', err.response?.data || err)
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [role])

  // RESET FORM
  const resetForm = () => {
    setShowForm(false)
    setEditingId(null)
    setTitle('')
    setDescription('')
    setProjectId('')
    setPriority('MEDIUM')
    setStatus('OPEN')
  }

  // OPEN CREATE FORM
  const openCreateForm = () => {
    setEditingId(null)
    setTitle('')
    setDescription('')
    setProjectId(projects.length ? String(projects[0].id) : '')
    setPriority('MEDIUM')
    setStatus('OPEN')
    setError('')
    setMessage('')
    setShowForm(true)
  }

  // OPEN EDIT FORM
  const openEditForm = (bug) => {
    setEditingId(bug.id)
    setTitle(bug.title || '')
    setDescription(bug.description || '')
    setPriority(bug.priority || 'MEDIUM')
    setStatus(bug.status || 'OPEN')
    setError('')
    setMessage('')
    setShowForm(true)
  }

  // CREATE OR UPDATE BUG
  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!title.trim() || !description.trim()) {
      setError('Please enter a title and description.')
      return
    }

    if (editingId === null && !projectId) {
      setError('Please select a project.')
      return
    }

    setSaving(true)

    try {
      if (editingId !== null) {
        await updateBug(
          editingId,
          title.trim(),
          description.trim(),
          status,
          priority
        )
        setMessage('Bug updated successfully.')
      } else {
        await createBug(
          projectId,
          title.trim(),
          description.trim(),
          priority
        )
        setMessage('Bug created successfully.')
      }

      resetForm()
      await loadData()
    } catch (err) {
      console.error('BUG SAVE ERROR:', err.response?.data || err)
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  // DELETE BUG
  const handleDelete = async (bug) => {
    if (!window.confirm(`Delete bug "${bug.title}"?`)) return

    setError('')
    setMessage('')

    try {
      await deleteBug(bug.id)
      setMessage('Bug deleted successfully.')
      await loadData()
    } catch (err) {
      console.error('BUG DELETE ERROR:', err.response?.data || err)
      setError(getErrorMessage(err))
    }
  }

  // ASSIGN BUG
  const handleAssign = async (event, bugId) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!developerEmail.trim()) {
      setError('Enter the developer email address.')
      return
    }

    try {
      await assignBug(bugId, developerEmail.trim())
      setMessage('Bug assigned successfully.')
      setAssigningId(null)
      setDeveloperEmail('')
      await loadData()
    } catch (err) {
      console.error('BUG ASSIGN ERROR:', err.response?.data || err)
      setError(getErrorMessage(err))
    }
  }

  // UPDATE BUG STATUS
  const handleStatusChange = async (bugId, newStatus) => {
    setError('')
    setMessage('')

    try {
      await updateBugStatus(bugId, newStatus)
      setMessage('Bug status updated successfully.')
      await loadData()
    } catch (err) {
      console.error('BUG STATUS ERROR:', err.response?.data || err)
      setError(getErrorMessage(err))
    }
  }

  // LOAD COMMENTS
  const loadComments = async (bugId) => {
    setCommentsLoading((previous) => ({
      ...previous,
      [bugId]: true,
    }))

    try {
      const data = await getComments(bugId)

      setComments((previous) => ({
        ...previous,
        [bugId]: Array.isArray(data) ? data : [],
      }))
    } catch (err) {
      console.error('COMMENT FETCH ERROR:', err.response?.data || err)
      setError(getErrorMessage(err))
    } finally {
      setCommentsLoading((previous) => ({
        ...previous,
        [bugId]: false,
      }))
    }
  }

  // OPEN OR CLOSE DISCUSSION
  const toggleComments = async (bugId) => {
    if (expandedBugId === bugId) {
      setExpandedBugId(null)
      return
    }

    setExpandedBugId(bugId)

    if (!comments[bugId]) {
      await loadComments(bugId)
    }
  }

  // ADD COMMENT
  const handleAddComment = async (event, bugId) => {
    event.preventDefault()

    const content = (commentDrafts[bugId] || '').trim()

    if (!content) {
      setError('Please enter a comment.')
      return
    }

    setError('')

    setCommentSaving((previous) => ({
      ...previous,
      [bugId]: true,
    }))

    try {
      await addComment(bugId, content)

      setCommentDrafts((previous) => ({
        ...previous,
        [bugId]: '',
      }))

      setMessage('Comment added successfully.')

      await loadComments(bugId)
    } catch (err) {
      console.error('COMMENT SAVE ERROR:', err.response?.data || err)
      setError(getErrorMessage(err))
    } finally {
      setCommentSaving((previous) => ({
        ...previous,
        [bugId]: false,
      }))
    }
  }

  // BADGE STYLING
  const badgeClass = (value) => {
    const styles = {
      OPEN: 'bg-blue-500/10 text-blue-400',
      IN_PROGRESS: 'bg-yellow-500/10 text-yellow-400',
      RESOLVED: 'bg-green-500/10 text-green-400',
      CLOSED: 'bg-slate-500/20 text-slate-400',
      LOW: 'bg-slate-500/20 text-slate-300',
      MEDIUM: 'bg-blue-500/10 text-blue-400',
      HIGH: 'bg-orange-500/10 text-orange-400',
      CRITICAL: 'bg-red-500/10 text-red-400',
    }

    return styles[value] || 'bg-slate-700 text-slate-300'
  }

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return ''
    return new Date(date).toLocaleString()
  }

  // FILTER BUGS
  const filteredBugs = bugs.filter((bug) => {
    const search = searchTerm.toLowerCase().trim()

    const matchesSearch =
      !search ||
      bug.title?.toLowerCase().includes(search) ||
      bug.description?.toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'ALL' || bug.status === statusFilter

    const matchesPriority =
      priorityFilter === 'ALL' || bug.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  // RESET FILTERS
  const resetFilters = () => {
    setSearchTerm('')
    setStatusFilter('ALL')
    setPriorityFilter('ALL')
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">All Bugs</h3>
          <p className="text-sm text-slate-400 mt-1">
            {canManage
              ? 'Create, manage and assign reported bugs.'
              : 'View your assigned bugs and update their status.'}
          </p>
        </div>

        {canManage && (
          <button
            onClick={openCreateForm}
            className="bg-indigo-600 hover:bg-indigo-500 px-5 py-3 rounded-xl font-semibold text-sm"
          >
            + Create Bug
          </button>
        )}
      </div>

      {/* MESSAGES */}

      {message && (
        <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-3 rounded-xl text-sm">
          {message}
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* CREATE / EDIT FORM */}

      {showForm && canManage && (
        <form
          onSubmit={handleSubmit}
          className="bg-[#151f33] border border-indigo-500/40 rounded-2xl p-6 space-y-5"
        >
          <h3 className="text-lg font-semibold">
            {editingId !== null ? 'Edit Bug' : 'Create New Bug'}
          </h3>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Bug title
            </label>
            <input
              required
              maxLength={150}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter bug title"
              className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Description
            </label>
            <textarea
              required
              maxLength={2000}
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the bug"
              className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500 resize-y"
            />
          </div>

          {editingId === null && (
            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Project
              </label>
              <select
                required
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none"
              >
                <option value="">Select a project</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none"
              >
                {PRIORITIES.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            {editingId !== null && (
              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none"
                >
                  {STATUSES.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-5 py-3 rounded-xl font-semibold text-sm"
            >
              {saving
                ? 'Saving...'
                : editingId !== null
                  ? 'Save Changes'
                  : 'Create Bug'}
            </button>

            <button
              type="button"
              onClick={resetForm}
              disabled={saving}
              className="bg-slate-700 hover:bg-slate-600 px-5 py-3 rounded-xl text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* SEARCH AND FILTERS */}

      {!loading && bugs.length > 0 && (
        <div className="bg-[#151f33] border border-slate-800 rounded-2xl p-5 space-y-4">

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Search bugs
            </label>

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by bug title or description..."
              className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Filter by status
              </label>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none"
              >
                <option value="ALL">All Statuses</option>
                {STATUSES.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Filter by priority
              </label>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none"
              >
                <option value="ALL">All Priorities</option>
                {PRIORITIES.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

          </div>

          <div className="flex flex-wrap justify-between items-center gap-3">
            <p className="text-sm text-slate-400">
              Showing {filteredBugs.length} of {bugs.length} bugs
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>

        </div>
      )}

      {/* BUG LIST */}

      <div className="space-y-4">

        {loading && (
          <p className="text-slate-400">Loading bugs...</p>
        )}

        {!loading && !error && bugs.length === 0 && (
          <div className="bg-[#151f33] border border-slate-800 rounded-2xl p-8 text-center">
            <h3 className="text-lg font-semibold">No bugs found</h3>
            <p className="text-slate-400 text-sm mt-2">
              {canManage
                ? 'Create your first bug to get started.'
                : 'No bugs have been assigned to you yet.'}
            </p>
          </div>
        )}

        {!loading && bugs.length > 0 && filteredBugs.length === 0 && (
          <div className="bg-[#151f33] border border-slate-800 rounded-2xl p-8 text-center">
            <h3 className="text-lg font-semibold">No matching bugs</h3>
            <p className="text-slate-400 text-sm mt-2">
              Try changing your search term or filters.
            </p>
          </div>
        )}

        {!loading && filteredBugs.map((bug) => (
          <div
            key={bug.id}
            className="bg-[#151f33] border border-slate-800 rounded-2xl p-6 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
              <div className="min-w-0">
                <h4 className="text-lg font-semibold">
                  #{bug.id} — {bug.title}
                </h4>

                <p className="text-sm text-slate-400 mt-2 whitespace-pre-wrap">
                  {bug.description}
                </p>

                <p className="text-xs text-slate-500 mt-3">
                  Project: {bug.project?.name || `Project #${bug.project?.id || 'N/A'}`}
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Assigned to: {bug.assignedTo?.email || 'Unassigned'}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 content-start">
                <span className={`text-xs px-3 py-1 rounded-full ${badgeClass(bug.status)}`}>
                  {bug.status}
                </span>

                <span className={`text-xs px-3 py-1 rounded-full ${badgeClass(bug.priority)}`}>
                  {bug.priority}
                </span>
              </div>
            </div>

            {/* ADMIN / MANAGER ACTIONS */}

            {canManage && (
              <div className="flex flex-wrap gap-2 border-t border-slate-800 pt-4">
                <button
                  onClick={() => openEditForm(bug)}
                  className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg text-sm"
                >
                  Edit
                </button>

                <button
                  onClick={() => {
                    setAssigningId(assigningId === bug.id ? null : bug.id)
                    setDeveloperEmail('')
                    setError('')
                    setMessage('')
                  }}
                  className="bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 px-4 py-2 rounded-lg text-sm"
                >
                  Assign Developer
                </button>

                <button
                  onClick={() => handleDelete(bug)}
                  className="bg-red-500/10 text-red-400 hover:bg-red-500/20 px-4 py-2 rounded-lg text-sm"
                >
                  Delete
                </button>
              </div>
            )}

            {/* ASSIGN FORM */}

            {canManage && assigningId === bug.id && (
              <form
                onSubmit={(event) => handleAssign(event, bug.id)}
                className="border-t border-slate-800 pt-4 flex flex-col sm:flex-row gap-3"
              >
                <input
                  required
                  type="email"
                  value={developerEmail}
                  onChange={(e) => setDeveloperEmail(e.target.value)}
                  placeholder="Developer email address"
                  className="flex-1 min-w-0 bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none"
                />

                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 px-5 py-3 rounded-xl text-sm font-semibold"
                >
                  Assign Bug
                </button>
              </form>
            )}

            {/* DEVELOPER STATUS ACTION */}

            {role === 'DEVELOPER' && (
              <div className="border-t border-slate-800 pt-4">
                <label className="block text-sm text-slate-300 mb-2">
                  Update bug status
                </label>

                <select
                  value={bug.status}
                  onChange={(e) => handleStatusChange(bug.id, e.target.value)}
                  className="w-full sm:w-64 bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none"
                >
                  {STATUSES.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            )}

            {/* COMMENTS SECTION */}

            <div className="border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => toggleComments(bug.id)}
                className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold"
              >
                {expandedBugId === bug.id
                  ? '− Hide Discussion'
                  : '+ View Discussion'}
              </button>

              {expandedBugId === bug.id && (
                <div className="mt-4 space-y-4">

                  {commentsLoading[bug.id] && (
                    <p className="text-slate-400 text-sm">
                      Loading comments...
                    </p>
                  )}

                  {!commentsLoading[bug.id] &&
                    comments[bug.id]?.length === 0 && (
                      <p className="text-slate-500 text-sm">
                        No comments yet. Start the discussion!
                      </p>
                    )}

                  {!commentsLoading[bug.id] &&
                    (comments[bug.id] || []).map((comment) => (
                      <div
                        key={comment.id}
                        className="bg-[#0b1120] border border-slate-800 rounded-xl p-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold text-indigo-300">
                              {comment.authorName}
                            </p>
                            <p className="text-xs text-slate-500">
                              {comment.authorEmail}
                            </p>
                          </div>

                          <p className="text-xs text-slate-500">
                            {formatDate(comment.createdAt)}
                          </p>
                        </div>

                        <p className="text-sm text-slate-300 mt-3 whitespace-pre-wrap">
                          {comment.content}
                        </p>
                      </div>
                    ))}

                  {/* ADD COMMENT FORM */}

                  <form
                    onSubmit={(event) => handleAddComment(event, bug.id)}
                    className="space-y-3"
                  >
                    <textarea
                      rows={3}
                      maxLength={2000}
                      required
                      value={commentDrafts[bug.id] || ''}
                      onChange={(e) =>
                        setCommentDrafts((previous) => ({
                          ...previous,
                          [bug.id]: e.target.value,
                        }))
                      }
                      placeholder="Write a comment or debugging update..."
                      className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500 resize-y text-sm"
                    />

                    <div className="flex justify-between items-center gap-3">
                      <p className="text-xs text-slate-500">
                        Maximum 2000 characters
                      </p>

                      <button
                        type="submit"
                        disabled={commentSaving[bug.id]}
                        className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-5 py-2 rounded-lg text-sm font-semibold"
                      >
                        {commentSaving[bug.id]
                          ? 'Posting...'
                          : 'Post Comment'}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BugsSection
