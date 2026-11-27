
import { useState, useEffect } from 'react'
import BugsSection from './BugsSection'
import KanbanBoard from './KanbanBoard'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'

import {
  Bug,
  Mail,
  Lock,
  User,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  LogOut,
  LayoutDashboard,
  Users,
  FolderKanban,
  Bell,
} from 'lucide-react'

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'

import { loginUser, registerUser, logoutUser } from './api/auth'
import { getBugs } from './api/bugs'

import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from './api/projects'

import {
  getAllUsers,
  createUser,
  resetUserPassword,
} from './api/users'

// =====================================
// CHART COLORS
// =====================================

const STATUS_COLORS = ['#3b82f6', '#eab308', '#22c55e', '#64748b']
const PRIORITY_COLORS = ['#64748b', '#3b82f6', '#f97316', '#ef4444']

// =====================================
// AUTHENTICATION PAGE
// =====================================

function AuthPage() {
  const navigate = useNavigate()

  const [isRegister, setIsRegister] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('DEVELOPER')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      if (isRegister) {
        const result = await registerUser(name, email, password, role)

        setMessage(result.message || 'Registration successful. Please sign in.')
        setIsRegister(false)
        setPassword('')
      } else {
        const user = await loginUser(email, password)

        const dashboard = {
          ADMIN: '/admin/dashboard',
          MANAGER: '/manager/dashboard',
          DEVELOPER: '/developer/dashboard',
        }

        navigate(dashboard[user.role] || '/', { replace: true })
      }
    } catch (err) {
      console.error('AUTHENTICATION ERROR:', err.response?.data || err.message)

      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Something went wrong. Please check your details and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex bg-[#0b1120] text-white">

      <div className="hidden lg:flex w-1/2 flex-col justify-between p-14 bg-gradient-to-br from-indigo-950 via-[#111b35] to-[#0b1120]">

        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-3 rounded-xl">
            <Bug size={26} />
          </div>
          <span className="text-2xl font-bold">BugTracker</span>
        </div>

        <div className="max-w-lg">
          <div className="text-indigo-400 font-semibold mb-4">
            DEVELOPMENT MANAGEMENT PLATFORM
          </div>

          <h1 className="text-5xl font-bold leading-tight mb-6">
            Build better software.
            <span className="text-indigo-400"> Together.</span>
          </h1>

          <p className="text-slate-400 text-lg leading-8">
            Track bugs, manage projects and collaborate with your
            development team through one simple workspace.
          </p>

          <div className="mt-10 flex items-center gap-3 text-slate-300">
            <ShieldCheck className="text-green-400" />
            Secure role-based access
          </div>
        </div>

        <p className="text-slate-500 text-sm">
          © 2026 BugTracker. All rights reserved.
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">

          <div className="lg:hidden flex items-center gap-3 mb-10">
            <Bug className="text-indigo-400" size={30} />
            <span className="text-2xl font-bold">BugTracker</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-3">
              {isRegister ? 'Create your account' : 'Welcome back'}
            </h2>

            <p className="text-slate-400">
              {isRegister
                ? 'Register to get started with BugTracker.'
                : 'Enter your credentials to access your workspace.'}
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl mb-5 text-sm">
              {error}
            </div>
          )}

          {message && (
            <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-3 rounded-xl mb-5 text-sm">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {isRegister && (
              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Full name
                </label>

                <div className="flex items-center bg-[#151f33] border border-slate-700 rounded-xl px-4">
                  <User size={18} className="text-slate-500" />

                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    placeholder="Your full name"
                    className="w-full bg-transparent p-4 outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Email address
              </label>

              <div className="flex items-center bg-[#151f33] border border-slate-700 rounded-xl px-4">
                <Mail size={18} className="text-slate-500" />

                <input
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-transparent p-4 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Password
              </label>

              <div className="flex items-center bg-[#151f33] border border-slate-700 rounded-xl px-4">
                <Lock size={18} className="text-slate-500" />

                <input
                  required
                  minLength={isRegister ? 8 : undefined}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="Enter your password"
                  className="w-full bg-transparent p-4 outline-none"
                />
              </div>
            </div>

            {isRegister && (
              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Register as
                </label>

                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-[#151f33] border border-slate-700 rounded-xl p-4 outline-none"
                >
                  <option value="DEVELOPER">Developer</option>
                  <option value="MANAGER">Manager</option>
                </select>
              </div>
            )}

            <button
              disabled={loading}
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 transition rounded-xl p-4 font-semibold"
            >
              {loading
                ? 'Please wait...'
                : isRegister
                  ? 'Create account'
                  : 'Sign in'}

              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <p className="text-center text-slate-400 mt-8">
            {isRegister
              ? 'Already have an account?'
              : "Don't have an account?"}

            <button
              onClick={() => {
                setIsRegister(!isRegister)
                setError('')
                setMessage('')
              }}
              className="text-indigo-400 font-semibold ml-2 hover:text-indigo-300"
            >
              {isRegister ? 'Sign in' : 'Register'}
            </button>
          </p>

        </div>
      </div>
    </div>
  )
}

// =====================================
// DASHBOARD PAGE
// =====================================

function DashboardPage({ role }) {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  // DASHBOARD NAVIGATION HISTORY

  const [activeTab, setActiveTab] = useState('Overview')
  const [navigationHistory, setNavigationHistory] = useState([])

  const navigateToTab = (tab) => {
    if (tab === activeTab) return

    setNavigationHistory((previous) => [...previous, activeTab])
    setActiveTab(tab)
  }

  const handleBack = () => {
    if (navigationHistory.length === 0) return

    const previousTab = navigationHistory[navigationHistory.length - 1]

    setNavigationHistory((previous) => previous.slice(0, -1))
    setActiveTab(previousTab)
  }

  // DASHBOARD BUG STATISTICS

  const [dashboardBugs, setDashboardBugs] = useState([])
  const [dashboardBugsLoading, setDashboardBugsLoading] = useState(false)
  const [dashboardBugsError, setDashboardBugsError] = useState('')

  // PROJECT STATES

  const [projects, setProjects] = useState([])
  const [projectsLoading, setProjectsLoading] = useState(false)
  const [projectsError, setProjectsError] = useState('')

  const [showProjectForm, setShowProjectForm] = useState(false)
  const [editingProjectId, setEditingProjectId] = useState(null)

  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')

  const [projectActionLoading, setProjectActionLoading] = useState(false)
  const [projectActionError, setProjectActionError] = useState('')
  const [projectActionMessage, setProjectActionMessage] = useState('')

  // USER STATES

  const [users, setUsers] = useState([])
  const [usersLoading, setUsersLoading] = useState(false)
  const [usersError, setUsersError] = useState('')

  const [showUserForm, setShowUserForm] = useState(false)
  const [newUserName, setNewUserName] = useState('')
  const [newUserEmail, setNewUserEmail] = useState('')
  const [newUserPassword, setNewUserPassword] = useState('')
  const [newUserRole, setNewUserRole] = useState('DEVELOPER')

  const [userActionLoading, setUserActionLoading] = useState(false)
  const [userActionError, setUserActionError] = useState('')
  const [userActionMessage, setUserActionMessage] = useState('')

  const [resetEmail, setResetEmail] = useState(null)
  const [resetPasswordValue, setResetPasswordValue] = useState('')

  // LOAD PROJECTS

  useEffect(() => {
    if (activeTab !== 'Projects') return

    const fetchProjects = async () => {
      setProjectsLoading(true)
      setProjectsError('')

      try {
        const data = await getProjects()
        setProjects(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error('PROJECT FETCH ERROR:', error.response?.data || error.message)

        setProjectsError(
          error.response?.data?.message || 'Could not load projects.'
        )
      } finally {
        setProjectsLoading(false)
      }
    }

    fetchProjects()
  }, [activeTab])

  // LOAD DASHBOARD BUG STATISTICS

  useEffect(() => {
    if (activeTab !== 'Overview') return

    const fetchDashboardBugs = async () => {
      setDashboardBugsLoading(true)
      setDashboardBugsError('')

      try {
        const data = await getBugs()
        setDashboardBugs(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error(
          'DASHBOARD BUG FETCH ERROR:',
          error.response?.data || error.message
        )

        setDashboardBugsError(
          error.response?.data?.message || 'Could not load bug statistics.'
        )
      } finally {
        setDashboardBugsLoading(false)
      }
    }

    fetchDashboardBugs()
  }, [activeTab, role])

  // CALCULATE BUG STATISTICS

  const bugStats = {
    total: dashboardBugs.length,
    open: dashboardBugs.filter((bug) => bug.status === 'OPEN').length,
    inProgress: dashboardBugs.filter((bug) => bug.status === 'IN_PROGRESS').length,
    resolved: dashboardBugs.filter((bug) => bug.status === 'RESOLVED').length,
    closed: dashboardBugs.filter((bug) => bug.status === 'CLOSED').length,
    critical: dashboardBugs.filter((bug) => bug.priority === 'CRITICAL').length,
  }

  const getStatusWidth = (count) => {
    if (bugStats.total === 0) return '0%'
    return `${(count / bugStats.total) * 100}%`
  }

  // CHART DATA - DERIVED FROM REAL BACKEND BUG DATA

  const statusChartData = [
    { name: 'Open', value: bugStats.open },
    { name: 'In Progress', value: bugStats.inProgress },
    { name: 'Resolved', value: bugStats.resolved },
    { name: 'Closed', value: bugStats.closed },
  ]

  const priorityChartData = [
    {
      name: 'Low',
      value: dashboardBugs.filter((bug) => bug.priority === 'LOW').length,
    },
    {
      name: 'Medium',
      value: dashboardBugs.filter((bug) => bug.priority === 'MEDIUM').length,
    },
    {
      name: 'High',
      value: dashboardBugs.filter((bug) => bug.priority === 'HIGH').length,
    },
    {
      name: 'Critical',
      value: bugStats.critical,
    },
  ]

  const projectChartData = Object.values(
    dashboardBugs.reduce((acc, bug) => {
      const projectName = bug.project?.name || 'Unassigned'

      if (!acc[projectName]) {
        acc[projectName] = {
          name: projectName,
          bugs: 0,
        }
      }

      acc[projectName].bugs += 1

      return acc
    }, {})
  )

  // LOAD USERS

  useEffect(() => {
    if (activeTab !== 'Users' || role !== 'ADMIN') return

    const fetchUsers = async () => {
      setUsersLoading(true)
      setUsersError('')

      try {
        const data = await getAllUsers()
        setUsers(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error('USER FETCH ERROR:', error.response?.data || error.message)

        setUsersError(
          error.response?.data?.message || 'Could not load users.'
        )
      } finally {
        setUsersLoading(false)
      }
    }

    fetchUsers()
  }, [activeTab, role])

  // LOGOUT

  const handleLogout = () => {
    logoutUser()
    navigate('/', { replace: true })
  }

  // PROJECT FUNCTIONS

  const resetProjectForm = () => {
    setShowProjectForm(false)
    setEditingProjectId(null)
    setProjectName('')
    setProjectDescription('')
    setProjectActionError('')
  }

  const openCreateProjectForm = () => {
    setEditingProjectId(null)
    setProjectName('')
    setProjectDescription('')
    setProjectActionError('')
    setProjectActionMessage('')
    setShowProjectForm(true)
  }

  const openEditProjectForm = (project) => {
    setEditingProjectId(project.id)
    setProjectName(project.name || '')
    setProjectDescription(project.description || '')
    setProjectActionError('')
    setProjectActionMessage('')
    setShowProjectForm(true)
  }

  const refreshProjects = async () => {
    const data = await getProjects()
    setProjects(Array.isArray(data) ? data : [])
  }

  const handleProjectSubmit = async (event) => {
    event.preventDefault()

    setProjectActionError('')
    setProjectActionMessage('')

    if (!projectName.trim()) {
      setProjectActionError('Project name is required.')
      return
    }

    setProjectActionLoading(true)

    try {
      if (editingProjectId !== null) {
        await updateProject(
          editingProjectId,
          projectName.trim(),
          projectDescription.trim()
        )

        setProjectActionMessage('Project updated successfully.')
      } else {
        await createProject(
          projectName.trim(),
          projectDescription.trim()
        )

        setProjectActionMessage('Project created successfully.')
      }

      resetProjectForm()
      await refreshProjects()

    } catch (error) {
      console.error('PROJECT SAVE ERROR:', error.response?.data || error.message)

      setProjectActionError(
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Could not save the project. Please try again.'
      )
    } finally {
      setProjectActionLoading(false)
    }
  }

  const handleDeleteProject = async (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.name}"?`
    )

    if (!confirmed) return

    setProjectActionError('')
    setProjectActionMessage('')
    setProjectActionLoading(true)

    try {
      await deleteProject(project.id)

      setProjectActionMessage('Project deleted successfully.')
      await refreshProjects()

    } catch (error) {
      console.error('PROJECT DELETE ERROR:', error.response?.data || error.message)

      setProjectActionError(
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Could not delete the project. Please try again.'
      )
    } finally {
      setProjectActionLoading(false)
    }
  }

  // USER FUNCTIONS

  const refreshUsers = async () => {
    const data = await getAllUsers()
    setUsers(Array.isArray(data) ? data : [])
  }

  const resetUserForm = () => {
    setShowUserForm(false)
    setNewUserName('')
    setNewUserEmail('')
    setNewUserPassword('')
    setNewUserRole('DEVELOPER')
  }

  const handleCreateUser = async (event) => {
    event.preventDefault()

    setUserActionError('')
    setUserActionMessage('')

    if (!newUserName.trim() || !newUserEmail.trim() || !newUserPassword) {
      setUserActionError('Please complete all user details.')
      return
    }

    setUserActionLoading(true)

    try {
      const result = await createUser(
        newUserName.trim(),
        newUserEmail.trim(),
        newUserPassword,
        newUserRole
      )

      setUserActionMessage(result.message || 'User created successfully.')
      resetUserForm()
      await refreshUsers()

    } catch (error) {
      console.error('USER CREATE ERROR:', error.response?.data || error.message)

      setUserActionError(
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Could not create user.'
      )
    } finally {
      setUserActionLoading(false)
    }
  }

  const handleResetPassword = async (event) => {
    event.preventDefault()

    setUserActionError('')
    setUserActionMessage('')

    if (!resetEmail || resetPasswordValue.length < 8) {
      setUserActionError('Password must contain at least 8 characters.')
      return
    }

    setUserActionLoading(true)

    try {
      await resetUserPassword(resetEmail, resetPasswordValue)

      setUserActionMessage(`Password reset successfully for ${resetEmail}.`)
      setResetEmail(null)
      setResetPasswordValue('')

    } catch (error) {
      console.error('PASSWORD RESET ERROR:', error.response?.data || error.message)

      setUserActionError(
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Could not reset password.'
      )
    } finally {
      setUserActionLoading(false)
    }
  }

  // SIDEBAR NAVIGATION

  const navigation = [
    { name: 'Overview', icon: LayoutDashboard },
    ...(role === 'ADMIN' ? [{ name: 'Users', icon: Users }] : []),
    { name: 'Projects', icon: FolderKanban },
    { name: 'Bugs', icon: Bug },
    { name: 'Kanban', icon: LayoutDashboard },
  ]

  return (
    <div className="min-h-screen bg-[#0b1120] flex text-slate-100">

      {/* SIDEBAR */}

      <aside className="w-64 bg-[#111b2e] border-r border-slate-800 p-6 hidden md:flex flex-col">

        <div className="flex items-center gap-3 mb-12">
          <Bug className="text-indigo-400" size={28} />
          <span className="text-xl font-bold">BugTracker</span>
        </div>

        <p className="text-xs uppercase text-slate-500 mb-4">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.name}
                onClick={() => navigateToTab(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                  activeTab === item.name
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:bg-slate-800'
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            )
          })}
        </nav>

        <div className="mt-auto border-t border-slate-800 pt-5">

          <p className="text-sm font-semibold">
            {user.name || 'User'}
          </p>

          <p className="text-xs text-slate-500 mt-1">
            {role}
          </p>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-slate-400 hover:text-red-400 mt-5 text-sm"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="flex-1 min-w-0">

        {/* HEADER WITH BACK BUTTON */}

        <header className="min-h-20 border-b border-slate-800 flex items-center justify-between px-6 md:px-10 gap-4">

          <div className="flex items-center gap-4">

            <button
              type="button"
              onClick={handleBack}
              disabled={navigationHistory.length === 0}
              className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
              title="Go to the previous dashboard section"
            >
              <ArrowLeft size={17} />
              <span>Back</span>
            </button>

            <div>
              <h1 className="text-xl font-bold">{activeTab}</h1>

              <p className="text-xs text-slate-500 mt-1">
                BugTracker / {activeTab}
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3">
            <Bell size={20} className="text-slate-400" />

            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold">
              {user.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-red-500/10 hover:text-red-400 transition"
            >
              <LogOut size={17} />
              <span>Logout</span>
            </button>
          </div>

        </header>

        <section className="p-6 md:p-10">

          <div className="mb-8">
            <p className="text-indigo-400 text-sm font-semibold mb-2">
              {role === 'ADMIN' ? 'ADMINISTRATION' : role + ' WORKSPACE'}
            </p>

            <h2 className="text-3xl font-bold mb-2">
              {activeTab === 'Overview'
                ? `Welcome back, ${user.name || 'User'}!`
                : activeTab}
            </h2>

            <p className="text-slate-400">
              Manage your BugTracker workspace.
            </p>
          </div>

          {/* =====================================
              OVERVIEW
          ===================================== */}

          {activeTab === 'Overview' && (
            <div className="space-y-8">

              {/* BUG STATISTICS */}

              <div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
                  <div>
                    <h3 className="text-xl font-semibold">
                      Bug Statistics
                    </h3>

                    <p className="text-sm text-slate-400 mt-1">
                      Overview of reported bugs and their current status.
                    </p>
                  </div>

                  <span className="text-xs text-slate-500">
                    {role === 'DEVELOPER'
                      ? 'Your assigned bugs'
                      : 'Workspace-wide statistics'}
                  </span>
                </div>

                {dashboardBugsLoading && (
                  <div className="bg-[#151f33] border border-slate-800 rounded-2xl p-6 text-slate-400">
                    Loading bug statistics...
                  </div>
                )}

                {dashboardBugsError && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl text-sm">
                    {dashboardBugsError}
                  </div>
                )}

                {!dashboardBugsLoading && !dashboardBugsError && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                      {[
                        {
                          name: 'Total Bugs',
                          count: bugStats.total,
                          color: 'text-indigo-400',
                          icon: Bug,
                        },
                        {
                          name: 'Open',
                          count: bugStats.open,
                          color: 'text-blue-400',
                          icon: Bell,
                        },
                        {
                          name: 'In Progress',
                          count: bugStats.inProgress,
                          color: 'text-yellow-400',
                          icon: LayoutDashboard,
                        },
                        {
                          name: 'Resolved',
                          count: bugStats.resolved,
                          color: 'text-green-400',
                          icon: ShieldCheck,
                        },
                        {
                          name: 'Closed',
                          count: bugStats.closed,
                          color: 'text-slate-400',
                          icon: Lock,
                        },
                        {
                          name: 'Critical Priority',
                          count: bugStats.critical,
                          color: 'text-red-400',
                          icon: Bug,
                        },
                      ].map((stat) => {
                        const Icon = stat.icon

                        return (
                          <div
                            key={stat.name}
                            className="bg-[#151f33] border border-slate-800 rounded-2xl p-6"
                          >
                            <div className="flex items-center justify-between mb-4">
                              <p className="text-sm text-slate-400">
                                {stat.name}
                              </p>

                              <Icon className={stat.color} size={22} />
                            </div>

                            <p className={`text-3xl font-bold ${stat.color}`}>
                              {stat.count}
                            </p>
                          </div>
                        )
                      })}

                    </div>

                    {/* STATUS DISTRIBUTION */}

                    <div className="bg-[#151f33] border border-slate-800 rounded-2xl p-6 mt-5">

                      <h3 className="text-lg font-semibold mb-5">
                        Bug Status Distribution
                      </h3>

                      {bugStats.total === 0 ? (
                        <p className="text-sm text-slate-400">
                          No bugs have been reported yet.
                        </p>
                      ) : (
                        <>
                          <div className="flex h-4 rounded-full overflow-hidden bg-slate-800 mb-6">
                            {bugStats.open > 0 && (
                              <div
                                className="bg-blue-500"
                                style={{ width: getStatusWidth(bugStats.open) }}
                              />
                            )}

                            {bugStats.inProgress > 0 && (
                              <div
                                className="bg-yellow-500"
                                style={{ width: getStatusWidth(bugStats.inProgress) }}
                              />
                            )}

                            {bugStats.resolved > 0 && (
                              <div
                                className="bg-green-500"
                                style={{ width: getStatusWidth(bugStats.resolved) }}
                              />
                            )}

                            {bugStats.closed > 0 && (
                              <div
                                className="bg-slate-500"
                                style={{ width: getStatusWidth(bugStats.closed) }}
                              />
                            )}
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

                            {[
                              {
                                name: 'Open',
                                count: bugStats.open,
                                color: 'bg-blue-500',
                              },
                              {
                                name: 'In Progress',
                                count: bugStats.inProgress,
                                color: 'bg-yellow-500',
                              },
                              {
                                name: 'Resolved',
                                count: bugStats.resolved,
                                color: 'bg-green-500',
                              },
                              {
                                name: 'Closed',
                                count: bugStats.closed,
                                color: 'bg-slate-500',
                              },
                            ].map((item) => (
                              <div key={item.name} className="flex items-center gap-2">
                                <span className={`w-3 h-3 rounded-full ${item.color}`} />

                                <div>
                                  <p className="text-sm text-slate-400">
                                    {item.name}
                                  </p>

                                  <p className="font-semibold">
                                    {item.count}
                                  </p>
                                </div>
                              </div>
                            ))}

                          </div>
                        </>
                      )}

                    </div>

                    {/* =====================================
                        ANALYTICS CHARTS
                    ===================================== */}

                    <div className="mt-8">

                      <div className="mb-5">
                        <h3 className="text-xl font-semibold">
                          Bug Analytics
                        </h3>

                        <p className="text-sm text-slate-400 mt-1">
                          Visual analysis of bugs across statuses, priorities and projects.
                        </p>
                      </div>

                      {bugStats.total === 0 ? (
                        <div className="bg-[#151f33] border border-slate-800 rounded-2xl p-8 text-center">
                          <Bug size={35} className="text-slate-500 mx-auto mb-3" />
                          <p className="text-slate-300 font-medium">
                            No analytics available yet
                          </p>
                          <p className="text-sm text-slate-500 mt-2">
                            Create bugs to see your charts here.
                          </p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

                          {/* STATUS DOUGHNUT CHART */}

                          <div className="bg-[#151f33] border border-slate-800 rounded-2xl p-6">
                            <h4 className="font-semibold mb-2">
                              Bugs by Status
                            </h4>

                            <p className="text-xs text-slate-400 mb-4">
                              Distribution of bugs by their current status.
                            </p>

                            <ResponsiveContainer width="100%" height={280}>
                              <PieChart>
                                <Pie
                                  data={statusChartData}
                                  dataKey="value"
                                  nameKey="name"
                                  cx="50%"
                                  cy="45%"
                                  innerRadius={65}
                                  outerRadius={95}
                                  paddingAngle={3}
                                >
                                  {statusChartData.map((entry, index) => (
                                    <Cell
                                      key={`status-${entry.name}`}
                                      fill={STATUS_COLORS[index]}
                                    />
                                  ))}
                                </Pie>

                                <Tooltip
                                  contentStyle={{
                                    backgroundColor: '#0b1120',
                                    border: '1px solid #334155',
                                    borderRadius: '10px',
                                    color: '#fff',
                                  }}
                                />

                                <Legend
                                  verticalAlign="bottom"
                                  wrapperStyle={{ fontSize: '12px' }}
                                />
                              </PieChart>
                            </ResponsiveContainer>
                          </div>

                          {/* PRIORITY BAR CHART */}

                          <div className="bg-[#151f33] border border-slate-800 rounded-2xl p-6">
                            <h4 className="font-semibold mb-2">
                              Bugs by Priority
                            </h4>

                            <p className="text-xs text-slate-400 mb-4">
                              Number of bugs under each priority level.
                            </p>

                            <ResponsiveContainer width="100%" height={280}>
                              <BarChart
                                data={priorityChartData}
                                margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                              >
                                <CartesianGrid
                                  strokeDasharray="3 3"
                                  stroke="#334155"
                                />

                                <XAxis
                                  dataKey="name"
                                  stroke="#94a3b8"
                                  tick={{ fontSize: 12 }}
                                />

                                <YAxis
                                  stroke="#94a3b8"
                                  allowDecimals={false}
                                  tick={{ fontSize: 12 }}
                                />

                                <Tooltip
                                  contentStyle={{
                                    backgroundColor: '#0b1120',
                                    border: '1px solid #334155',
                                    borderRadius: '10px',
                                    color: '#fff',
                                  }}
                                />

                                <Bar
                                  dataKey="value"
                                  name="Bugs"
                                  radius={[6, 6, 0, 0]}
                                >
                                  {priorityChartData.map((entry, index) => (
                                    <Cell
                                      key={`priority-${entry.name}`}
                                      fill={PRIORITY_COLORS[index]}
                                    />
                                  ))}
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          </div>

                          {/* PROJECT BAR CHART */}

                          <div className="bg-[#151f33] border border-slate-800 rounded-2xl p-6 xl:col-span-2">
                            <h4 className="font-semibold mb-2">
                              Bugs by Project
                            </h4>

                            <p className="text-xs text-slate-400 mb-4">
                              Number of bugs reported under each project.
                            </p>

                            {projectChartData.length === 0 ? (
                              <p className="text-sm text-slate-400 py-8 text-center">
                                No project data available.
                              </p>
                            ) : (
                              <ResponsiveContainer width="100%" height={300}>
                                <BarChart
                                  data={projectChartData}
                                  margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
                                >
                                  <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="#334155"
                                  />

                                  <XAxis
                                    dataKey="name"
                                    stroke="#94a3b8"
                                    tick={{ fontSize: 12 }}
                                    interval={0}
                                  />

                                  <YAxis
                                    stroke="#94a3b8"
                                    allowDecimals={false}
                                    tick={{ fontSize: 12 }}
                                  />

                                  <Tooltip
                                    contentStyle={{
                                      backgroundColor: '#0b1120',
                                      border: '1px solid #334155',
                                      borderRadius: '10px',
                                      color: '#fff',
                                    }}
                                  />

                                  <Bar
                                    dataKey="bugs"
                                    name="Bugs"
                                    fill="#818cf8"
                                    radius={[6, 6, 0, 0]}
                                  />
                                </BarChart>
                              </ResponsiveContainer>
                            )}
                          </div>

                        </div>
                      )}

                    </div>

                  </>
                )}
              </div>

              {/* QUICK NAVIGATION */}

              <div>
                <h3 className="text-xl font-semibold mb-5">
                  Quick Navigation
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                  {[
                    ...(role === 'ADMIN'
                      ? [{
                          name: 'Users',
                          icon: Users,
                          description: 'Manage user accounts.',
                        }]
                      : []),
                    {
                      name: 'Projects',
                      icon: FolderKanban,
                      description: 'Manage development projects.',
                    },
                    {
                      name: 'Bugs',
                      icon: Bug,
                      description: 'Monitor reported bugs.',
                    },
                    {
                      name: 'Kanban',
                      icon: LayoutDashboard,
                      description: 'Visualize and track bugs by status.',
                    },
                  ].map((item) => {
                    const Icon = item.icon

                    return (
                      <button
                        key={item.name}
                        onClick={() => navigateToTab(item.name)}
                        className="text-left bg-[#151f33] border border-slate-800 rounded-2xl p-6 hover:border-indigo-500 transition"
                      >
                        <Icon className="text-indigo-400 mb-5" size={25} />

                        <h3 className="text-xl font-bold">
                          {item.name}
                        </h3>

                        <p className="text-sm text-slate-400 mt-2">
                          {item.description}
                        </p>
                      </button>
                    )
                  })}

                </div>
              </div>

            </div>
          )}

          {/* =====================================
              USER MANAGEMENT
          ===================================== */}

          {activeTab === 'Users' && role === 'ADMIN' && (
            <div className="space-y-6">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">
                    All Users
                  </h3>

                  <p className="text-sm text-slate-400 mt-1">
                    Create accounts and manage your team.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setShowUserForm(!showUserForm)
                    setUserActionError('')
                    setUserActionMessage('')
                    setResetEmail(null)
                  }}
                  className="bg-indigo-600 hover:bg-indigo-500 px-5 py-3 rounded-xl font-semibold text-sm"
                >
                  + Create User
                </button>
              </div>

              {userActionMessage && (
                <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-3 rounded-xl text-sm">
                  {userActionMessage}
                </div>
              )}

              {userActionError && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-sm">
                  {userActionError}
                </div>
              )}

              {/* CREATE USER FORM */}

              {showUserForm && (
                <form
                  onSubmit={handleCreateUser}
                  className="bg-[#151f33] border border-indigo-500/40 rounded-2xl p-6 space-y-5"
                >
                  <h3 className="text-lg font-semibold">
                    Create New User
                  </h3>

                  <div>
                    <label className="block text-sm text-slate-300 mb-2">
                      Full name
                    </label>

                    <input
                      required
                      value={newUserName}
                      onChange={(e) => setNewUserName(e.target.value)}
                      placeholder="Enter full name"
                      className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-slate-300 mb-2">
                      Email address
                    </label>

                    <input
                      required
                      type="email"
                      value={newUserEmail}
                      onChange={(e) => setNewUserEmail(e.target.value)}
                      placeholder="Enter email address"
                      className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-slate-300 mb-2">
                      Temporary password
                    </label>

                    <input
                      required
                      minLength={8}
                      type="password"
                      value={newUserPassword}
                      onChange={(e) => setNewUserPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-slate-300 mb-2">
                      User role
                    </label>

                    <select
                      value={newUserRole}
                      onChange={(e) => setNewUserRole(e.target.value)}
                      className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none"
                    >
                      <option value="DEVELOPER">Developer</option>
                      <option value="MANAGER">Manager</option>
                    </select>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={userActionLoading}
                      className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-5 py-3 rounded-xl font-semibold text-sm"
                    >
                      {userActionLoading ? 'Creating...' : 'Create User'}
                    </button>

                    <button
                      type="button"
                      onClick={resetUserForm}
                      className="bg-slate-700 hover:bg-slate-600 px-5 py-3 rounded-xl font-semibold text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* RESET PASSWORD FORM */}

              {resetEmail && (
                <form
                  onSubmit={handleResetPassword}
                  className="bg-[#151f33] border border-indigo-500/40 rounded-2xl p-6 space-y-5"
                >
                  <h3 className="text-lg font-semibold">
                    Reset Password
                  </h3>

                  <p className="text-sm text-slate-400">
                    Resetting password for: {resetEmail}
                  </p>

                  <div>
                    <label className="block text-sm text-slate-300 mb-2">
                      New password
                    </label>

                    <input
                      required
                      minLength={8}
                      type="password"
                      value={resetPasswordValue}
                      onChange={(e) => setResetPasswordValue(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={userActionLoading}
                      className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-5 py-3 rounded-xl font-semibold text-sm"
                    >
                      {userActionLoading ? 'Resetting...' : 'Reset Password'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setResetEmail(null)
                        setResetPasswordValue('')
                      }}
                      className="bg-slate-700 hover:bg-slate-600 px-5 py-3 rounded-xl font-semibold text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* USERS TABLE */}

              <div className="bg-[#151f33] border border-slate-800 rounded-2xl p-6">

                {usersLoading && (
                  <p className="text-slate-400">
                    Loading users...
                  </p>
                )}

                {usersError && (
                  <p className="text-red-400">
                    {usersError}
                  </p>
                )}

                {!usersLoading && !usersError && users.length === 0 && (
                  <p className="text-slate-400">
                    No users found.
                  </p>
                )}

                {!usersLoading && users.length > 0 && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[650px]">
                      <thead>
                        <tr className="text-xs uppercase text-slate-500 border-b border-slate-700">
                          <th className="py-4 px-3">User</th>
                          <th className="py-4 px-3">Email</th>
                          <th className="py-4 px-3">Role</th>
                          <th className="py-4 px-3">Status</th>
                          <th className="py-4 px-3">Actions</th>
                        </tr>
                      </thead>

                      <tbody>
                        {users.map((item) => (
                          <tr
                            key={item.id}
                            className="border-b border-slate-800 last:border-0"
                          >
                            <td className="py-4 px-3 font-medium">
                              {item.name}
                            </td>

                            <td className="py-4 px-3 text-sm text-slate-400">
                              {item.email}
                            </td>

                            <td className="py-4 px-3">
                              <span className="text-xs bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full">
                                {item.role}
                              </span>
                            </td>

                            <td className="py-4 px-3">
                              <span className="text-xs text-green-400">
                                {item.message}
                              </span>
                            </td>

                            <td className="py-4 px-3">
                              <button
                                onClick={() => {
                                  setResetEmail(item.email)
                                  setResetPasswordValue('')
                                  setUserActionError('')
                                  setUserActionMessage('')
                                  setShowUserForm(false)
                                }}
                                className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold whitespace-nowrap"
                              >
                                Reset Password
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

              </div>

            </div>
          )}

          {/* =====================================
              PROJECT MANAGEMENT
          ===================================== */}

          {activeTab === 'Projects' && (
            <div className="space-y-6">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">
                    All Projects
                  </h3>

                  <p className="text-sm text-slate-400 mt-1">
                    Create and manage your development projects.
                  </p>
                </div>

                <button
                  onClick={openCreateProjectForm}
                  className="bg-indigo-600 hover:bg-indigo-500 px-5 py-3 rounded-xl font-semibold text-sm transition"
                >
                  + Create Project
                </button>
              </div>

              {projectActionMessage && (
                <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-3 rounded-xl text-sm">
                  {projectActionMessage}
                </div>
              )}

              {projectActionError && !showProjectForm && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-sm">
                  {projectActionError}
                </div>
              )}

              {showProjectForm && (
                <form
                  onSubmit={handleProjectSubmit}
                  className="bg-[#151f33] border border-indigo-500/40 rounded-2xl p-6 space-y-5"
                >
                  <h3 className="text-lg font-semibold">
                    {editingProjectId !== null
                      ? 'Edit Project'
                      : 'Create New Project'}
                  </h3>

                  {projectActionError && (
                    <p className="text-red-400 text-sm">
                      {projectActionError}
                    </p>
                  )}

                  <div>
                    <label className="block text-sm text-slate-300 mb-2">
                      Project name
                    </label>

                    <input
                      required
                      maxLength={150}
                      value={projectName}
                      onChange={(event) => setProjectName(event.target.value)}
                      placeholder="Enter project name"
                      className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-slate-300 mb-2">
                      Description
                    </label>

                    <textarea
                      value={projectDescription}
                      onChange={(event) => setProjectDescription(event.target.value)}
                      placeholder="Describe this project"
                      rows={4}
                      className="w-full bg-[#0b1120] border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500 resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={projectActionLoading}
                      className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-5 py-3 rounded-xl font-semibold text-sm"
                    >
                      {projectActionLoading
                        ? 'Saving...'
                        : editingProjectId !== null
                          ? 'Save Changes'
                          : 'Create Project'}
                    </button>

                    <button
                      type="button"
                      onClick={resetProjectForm}
                      disabled={projectActionLoading}
                      className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 px-5 py-3 rounded-xl font-semibold text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="bg-[#151f33] border border-slate-800 rounded-2xl p-6">

                {projectsLoading && (
                  <p className="text-slate-400">Loading projects...</p>
                )}

                {projectsError && (
                  <p className="text-red-400">{projectsError}</p>
                )}

                {!projectsLoading && !projectsError && projects.length === 0 && (
                  <p className="text-slate-400">
                    No projects found. Create your first project above.
                  </p>
                )}

                {!projectsLoading && projects.map((project) => (
                  <div
                    key={project.id}
                    className="border-b border-slate-700 py-5 last:border-0"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

                      <div className="min-w-0">
                        <h4 className="font-semibold text-lg">
                          {project.name}
                        </h4>

                        <p className="text-sm text-slate-400 mt-2 whitespace-pre-wrap">
                          {project.description || 'No description provided.'}
                        </p>

                        <p className="text-xs text-slate-500 mt-3">
                          Project ID: {project.id}
                        </p>
                      </div>

                      <div className="flex gap-2 shrink-0">
                        <button
                          onClick={() => openEditProjectForm(project)}
                          disabled={projectActionLoading}
                          className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 px-4 py-2 rounded-lg text-sm"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDeleteProject(project)}
                          disabled={projectActionLoading}
                          className="bg-red-600/20 hover:bg-red-600/30 text-red-400 disabled:opacity-50 px-4 py-2 rounded-lg text-sm"
                        >
                          Delete
                        </button>
                      </div>

                    </div>
                  </div>
                ))}

              </div>
            </div>
          )}

          {/* =====================================
              BUG MANAGEMENT
          ===================================== */}

          {activeTab === 'Bugs' && (
            <BugsSection role={role} />
          )}

          {/* =====================================
              KANBAN BOARD
          ===================================== */}

          {activeTab === 'Kanban' && (
            <KanbanBoard role={role} />
          )}

        </section>
      </main>
    </div>
  )
}

// =====================================
// PROTECTED DASHBOARD
// =====================================

function ProtectedDashboard({ role }) {
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  if (!token) {
    return <Navigate to="/" replace />
  }

  if (user.role !== role) {
    return <Navigate to="/" replace />
  }

  return <DashboardPage role={role} />
}

// =====================================
// MAIN APP
// =====================================

function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />

      <Route
        path="/admin/dashboard"
        element={<ProtectedDashboard role="ADMIN" />}
      />

      <Route
        path="/manager/dashboard"
        element={<ProtectedDashboard role="MANAGER" />}
      />

      <Route
        path="/developer/dashboard"
        element={<ProtectedDashboard role="DEVELOPER" />}
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
