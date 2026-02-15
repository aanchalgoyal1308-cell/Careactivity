import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { sendOtp, verifyOtp } from '../services/auth'

type Step = 'phone' | 'otp'

export default function LoginPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('phone')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [demoOtp, setDemoOtp] = useState<string | null>(null)

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const result = sendOtp(phone)
    if (!result.success) {
      setError('Please enter a valid phone number (at least 10 digits).')
      return
    }
    setDemoOtp(result.demoOtp ?? null)
    setStep('otp')
  }

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const result = verifyOtp(phone, otp)
    if (!result.success) {
      setError('Invalid or expired OTP. Please try again or request a new code.')
      return
    }
    navigate('/tasks', { replace: true })
  }

  const handleBack = () => {
    setStep('phone')
    setOtp('')
    setError('')
    setDemoOtp(null)
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Careactivity</h1>
        <p style={styles.subtitle}>Sign in with your phone number</p>

        {step === 'phone' ? (
          <form onSubmit={handleRequestOtp} style={styles.form}>
            <label style={styles.label} htmlFor="phone">
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="e.g. +1 234 567 8900"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={styles.input}
              autoComplete="tel"
            />
            {error && <p style={styles.error}>{error}</p>}
            <button type="submit" style={styles.button}>
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} style={styles.form}>
            <p style={styles.phoneDisplay}>{phone}</p>
            <label style={styles.label} htmlFor="otp">
              Enter 6-digit OTP
            </label>
            <input
              id="otp"
              type="text"
              inputMode="numeric"
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              style={styles.input}
              maxLength={6}
            />
            {demoOtp && (
              <p style={styles.demoHint}>For demo, your OTP is: {demoOtp}</p>
            )}
            {error && <p style={styles.error}>{error}</p>}
            <button type="submit" style={styles.button} disabled={otp.length !== 6}>
              Verify & continue
            </button>
            <button
              type="button"
              onClick={handleBack}
              style={styles.backButton}
            >
              Change number
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100dvh',
    width: '100%',
    maxWidth: 480,
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(180deg, #f0f4f0 0%, #e8eee8 100%)',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    padding: 'max(20px, env(safe-area-inset-top)) max(20px, env(safe-area-inset-right)) max(20px, env(safe-area-inset-bottom)) max(20px, env(safe-area-inset-left))',
    boxSizing: 'border-box',
  },
  card: {
    background: '#fff',
    borderRadius: 16,
    boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
    padding: 28,
    width: '100%',
    boxSizing: 'border-box',
  },
  title: {
    margin: 0,
    fontSize: 22,
    fontWeight: 600,
    color: '#2d3a2d',
    textAlign: 'center',
  },
  subtitle: {
    margin: '8px 0 20px',
    fontSize: 15,
    color: '#6b7b6b',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 18,
  },
  label: {
    fontSize: 15,
    fontWeight: 500,
    color: '#2d3a2d',
  },
  input: {
    padding: '14px 16px',
    fontSize: 16,
    minHeight: 48,
    border: '1px solid #c5d0c5',
    borderRadius: 10,
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
  },
  phoneDisplay: {
    margin: 0,
    fontSize: 14,
    color: '#6b7b6b',
  },
  demoHint: {
    margin: 0,
    fontSize: 13,
    color: '#5a6b5a',
    background: '#e8f0e8',
    padding: '10px 12px',
    borderRadius: 10,
  },
  error: {
    margin: 0,
    fontSize: 13,
    color: '#8b6914',
    background: '#faf6e8',
    padding: '10px 12px',
    borderRadius: 10,
  },
  button: {
    padding: '14px 20px',
    minHeight: 48,
    fontSize: 16,
    fontWeight: 600,
    color: '#fff',
    background: '#4a7c59',
    border: 'none',
    borderRadius: 10,
    cursor: 'pointer',
  },
  backButton: {
    padding: '12px 16px',
    minHeight: 48,
    fontSize: 15,
    color: '#6b7b6b',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
  },
}
