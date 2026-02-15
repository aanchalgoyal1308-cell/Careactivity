import { ReactNode } from 'react'

interface AppLayoutProps {
  children: ReactNode
  /** Optional top bar content (e.g. title, user, actions) */
  header?: ReactNode
}

export default function AppLayout({ children, header }: AppLayoutProps) {
  return (
    <div style={styles.wrapper}>
      {header ? <header style={styles.header}>{header}</header> : null}
      <main style={styles.main}>{children}</main>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    minHeight: '100dvh',
    background: '#f0f4f0',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    color: '#2d3a2d',
  },
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    background: '#fff',
    borderBottom: '1px solid #e0e8e0',
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
  },
  main: {
    maxWidth: 600,
    margin: '0 auto',
    padding: 16,
    paddingBottom: 24,
    boxSizing: 'border-box',
  },
}
