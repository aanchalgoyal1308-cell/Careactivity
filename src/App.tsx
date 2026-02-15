import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { getSession, logout } from './services/auth'
import AppLayout from './components/AppLayout'
import TopNav from './components/TopNav'
import LoginPage from './pages/LoginPage'
import TasksPage from './pages/TasksPage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const user = getSession()
  if (!user) {
    return <Navigate to="/login" replace />
  }
  return <>{children}</>
}

function TasksLayout() {
  const navigate = useNavigate()
  const user = getSession()
  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }
  return (
    <AppLayout
      header={<TopNav user={user} onLogout={handleLogout} title="Careactivity" />}
    >
      <TasksPage />
    </AppLayout>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <TasksLayout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/"
          element={<Navigate to={getSession() ? '/tasks' : '/login'} replace />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
