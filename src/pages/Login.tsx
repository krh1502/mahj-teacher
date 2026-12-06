import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthForm from '@/components/AuthForm'
import { useAuth } from '@/hooks/useAuth'

export default function Login() {
  const { user, admin, signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/lessons'

  if (user) {
    if (admin) {
      return <Navigate to="/admin" replace />
    }
    return <Navigate to={redirectTo} replace />
  }

  return (
    <AuthForm
      title="Log in"
      description="View your progress and continue learning by signing in"
      submitLabel="Log in"
      fields={[
        { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
        { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
      ]}
      onSubmit={async ({ email, password }) => {
        await signIn(email, password)
        navigate(redirectTo, { replace: true })
      }}
      footer={
        <div className="flex flex-col gap-2">
          <Link to="/forgot-password" className="font-medium text-primary hover:underline">
            Forgot password?
          </Link>
          <span>
            New here?{' '}
            <Link to="/signup" className="font-medium text-primary hover:underline">
              Create an account
            </Link>
          </span>
        </div>
      }
    />
  )
}
