import React from 'react'
import ReactDOM from 'react-dom/client'
import '../ui-template/src/styles.css'
import './index.css'
import './styles/chessist-shell.css'
import { applyTheme } from './data/theme'
import App from './App'

class AppErrorBoundary extends React.Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    if (!this.state.error) return this.props.children
    return (
      <main role="alert" style={{ padding: 24, color: 'rgb(var(--fg))', background: 'rgb(var(--bg))', minHeight: '100vh' }}>
        <h1>Chess Topper could not display this page</h1>
        <p>Restart the app or reload the window. If this continues, report the error below.</p>
        <pre style={{ whiteSpace: 'pre-wrap', marginBlock: 12 }}>{String(this.state.error?.message || this.state.error)}</pre>
        <button type="button" onClick={() => window.location.reload()}>Reload</button>
      </main>
    )
  }
}

applyTheme()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppErrorBoundary><App /></AppErrorBoundary>
  </React.StrictMode>
)
