import { useEffect, useRef, useState } from 'react'
import { clearAccessToken, readAccessToken } from './api/authApi'
import { createTask, deleteTask, getTasks, updateTask } from './api/taskApi'
import Header from './components/Header'
import AuthPage from './views/AuthPage'
import DashboardView from './views/DashboardView'
import CalendarView from './views/CalendarView'
import CompletedView from './views/CompletedView'
import './App.css'

function App() {
  const [token, setToken] = useState(readAccessToken)
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(() => Boolean(readAccessToken()))
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [authMode, setAuthMode] = useState('login')

  useEffect(() => {
    if (!token) return undefined

    let active = true
    getTasks(token)
      .then((data) => {
        if (active) {
          setTasks(data)
          setError('')
        }
      })
      .catch((requestError) => {
        if (!active) return
        if (requestError.status === 401) {
          clearAccessToken()
          setToken(null)
          setTasks([])
          setIsLoading(false)
          setAuthMode('login')
          setNotice('Sesi Anda berakhir. Silakan masuk kembali.')
        } else {
          setError(requestError.message)
        }
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => {
      active = false
    }
  }, [token])

  const [editingId, setEditingId] = useState(null)
  const [view, setView] = useState('dashboard')
  const mainRef = useRef(null)

  const editingTask = tasks.find((task) => task.id === editingId) ?? null

  const handleNavigate = (nextView) => {
    if (nextView === view) return
    setView(nextView)
    setEditingId(null)
    // Pindahkan fokus ke area konten supaya pengguna keyboard tidak tertinggal di nav.
    requestAnimationFrame(() => mainRef.current?.focus())
  }

  const handleRequestError = (requestError) => {
    if (requestError.status === 401) {
      clearAccessToken()
      setToken(null)
      setTasks([])
      setIsLoading(false)
      setAuthMode('login')
      setNotice('Sesi Anda berakhir. Silakan masuk kembali.')
      return
    }
    setError(requestError.message)
  }

  const updateTaskStatus = async (id, completed) => {
    try {
      const updatedTask = await updateTask(id, { completed: Boolean(completed) }, token)
      setTasks((previous) =>
        previous.map((task) => (task.id === id ? updatedTask : task)),
      )
      setError('')
    } catch (requestError) {
      handleRequestError(requestError)
    }
  }

  const handleEditTask = (id) => {
    setEditingId(id)
    if (view !== 'dashboard') setView('dashboard')
  }

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id, token)
      setTasks((previous) => previous.filter((task) => task.id !== id))
      if (editingId === id) setEditingId(null)
      setError('')
    } catch (requestError) {
      handleRequestError(requestError)
    }
  }

  const handleSubmitTask = async (values) => {
    try {
      if (editingTask) {
        const updatedTask = await updateTask(editingTask.id, values, token)
        setTasks((previous) =>
          previous.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
        )
        setEditingId(null)
      } else {
        const createdTask = await createTask(values, token)
        setTasks((previous) => [createdTask, ...previous])
      }
      setError('')
    } catch (requestError) {
      if (requestError.status === 401) handleRequestError(requestError)
      throw requestError
    }
  }

  const handleLogout = () => {
    clearAccessToken()
    setToken(null)
    setTasks([])
    setIsLoading(false)
    setEditingId(null)
    setView('dashboard')
    setError('')
    setNotice('')
    setAuthMode('login')
  }

  const handleAuthenticated = (accessToken) => {
    setNotice('')
    setError('')
    setIsLoading(true)
    setToken(accessToken)
  }

  const handleRegistered = () => {
    setAuthMode('login')
    setNotice('Registrasi berhasil. Silakan masuk dengan akun Anda.')
  }

  if (!token) {
    return (
      <AuthPage
        mode={authMode}
        onModeChange={setAuthMode}
        notice={notice}
        onAuthenticated={handleAuthenticated}
        onRegistered={handleRegistered}
      />
    )
  }

  const sharedTaskProps = {
    tasks,
    editingId,
    onUpdateStatus: updateTaskStatus,
    onEditTask: handleEditTask,
    onDeleteTask: handleDeleteTask,
  }

  return (
    <div className="app">
      <Header view={view} onNavigate={handleNavigate} onLogout={handleLogout} />

      <main className="dashboard" id="main" tabIndex={-1} ref={mainRef}>
        {error && <p className="app-error" role="alert">{error}</p>}
        {isLoading ? (
          <p role="status">Memuat tugas...</p>
        ) : (
          <>
            <div className="view" hidden={view !== 'dashboard'}>
              <DashboardView
                {...sharedTaskProps}
                editingTask={editingTask}
                onSubmitTask={handleSubmitTask}
                onCancelEdit={() => setEditingId(null)}
              />
            </div>

            <div className="view" hidden={view !== 'kalender'}>
              <CalendarView {...sharedTaskProps} />
            </div>

            <div className="view" hidden={view !== 'selesai'}>
              <CompletedView {...sharedTaskProps} />
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default App
