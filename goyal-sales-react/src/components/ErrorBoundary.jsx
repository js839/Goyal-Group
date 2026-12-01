import { Component } from 'react';
import { AlertTriangle } from 'lucide-react';

/** Keeps one broken screen from blanking the whole app; resets when the route changes. */
export default class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidUpdate(prev) { if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null }); }
  componentDidCatch(error) { console.error('[Screen error]', error); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="page"><div className="empty">
        <div className="ico" style={{ background: 'var(--danger-bg)', color: 'var(--danger)' }}><AlertTriangle size={26} /></div>
        <div className="b" style={{ color: 'var(--ink)' }}>Something went wrong on this screen</div>
        <div className="small mt8">{String(this.state.error?.message || '')}</div>
        <button className="btn ghost sm mt16" onClick={() => window.history.back()}>Go back</button>
      </div></div>
    );
  }
}
