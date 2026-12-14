import { useState } from 'react'
import { loginUser, registerUser, saveAccessToken } from '../api/authApi'

function AuthPage({ mode, onModeChange, notice, onAuthenticated, onRegistered }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isRegister = mode === 'register'

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      if (isRegister) {
        await registerUser({ email: email.trim(), password })
        setPassword('')
        onRegistered()
      } else {
        const result = await loginUser({ email: email.trim(), password })
        saveAccessToken(result.accessToken)
        onAuthenticated(result.accessToken)
      }
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const switchMode = () => {
    setError('')
    onModeChange(isRegister ? 'login' : 'register')
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <p className="auth-card__brand">TaskFlow</p>
        <h1 id="auth-title" className="auth-card__title">
          {isRegister ? 'Buat akun baru' : 'Selamat datang kembali'}
        </h1>
        <p className="auth-card__description">
          {isRegister
            ? 'Daftar untuk menyimpan dan mengelola tugas Anda.'
            : 'Masuk untuk melanjutkan mengelola tugas Anda.'}
        </p>

        {notice && <p className="auth-message" role="status">{notice}</p>}
        {error && <p className="auth-message auth-message--error" role="alert">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              name="password"
              type="password"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              minLength={8}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          <button className="btn btn--primary" type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? 'Memproses...'
              : isRegister
                ? 'Daftar'
                : 'Masuk'}
          </button>
        </form>

        <p className="auth-card__switch">
          {isRegister ? 'Sudah punya akun? ' : 'Belum punya akun? '}
          <button type="button" onClick={switchMode}>
            {isRegister ? 'Masuk' : 'Daftar'}
          </button>
        </p>
      </section>
    </main>
  )
}

export default AuthPage
