import type { User } from '../types'

interface TopNavProps {
  user: User | null
  onLogout: () => void
  title?: string
}

export default function TopNav({ user, onLogout, title = 'Careactivity' }: TopNavProps) {
  return (
    <div style={styles.bar}>
      <span style={styles.title}>{title}</span>
      <div style={styles.right}>
        {user ? (
          <>
            <span style={styles.user}>{user.phone ?? user.email ?? 'Signed in'}</span>
            <button
              type="button"
              onClick={onLogout}
              style={styles.logoutBtn}
              aria-label="Sign out"
            >
              Sign out
            </button>
          </>
        ) : null}
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  bar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 56,
    padding: '0 16px',
    gap: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 600,
    color: '#2d3a2d',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  user: {
    fontSize: 13,
    color: '#6b7b6b',
    maxWidth: 120,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  logoutBtn: {
    minHeight: 44,
    padding: '10px 14px',
    fontSize: 14,
    color: '#6b7b6b',
    background: 'transparent',
    border: '1px solid #c5d0c5',
    borderRadius: 10,
    cursor: 'pointer',
  },
}
