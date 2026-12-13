import { Component } from 'react';

const RELOAD_KEY = 'nexluit:chunk-reload';
// After a new deployment, a tab opened earlier may ask for page files that no longer exist.
const isMissingChunk = (error) => /dynamically imported module|Importing a module script failed|Unable to preload CSS/i.test(error?.message || '');

// Shows a helpful message instead of a blank page when something breaks.
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    if (!isMissingChunk(error)) return;
    // Reload to get the new version, at most once a minute so a real outage cannot cause a loop.
    try {
      const last = Number(sessionStorage.getItem(RELOAD_KEY)) || 0;
      if (Date.now() - last < 60000) return;
      sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
      window.location.reload();
    } catch { /* storage is blocked: the visitor can use the button below */ }
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <main className="container crash" role="alert">
        <h1>Something went wrong</h1>
        <p className="muted">This page could not be shown. Reloading usually fixes it.</p>
        <div className="crash__actions">
          <button type="button" className="btn btn--primary" onClick={() => window.location.reload()}>Reload page</button>
          <a className="btn btn--secondary" href="/">Go to Home</a>
        </div>
      </main>
    );
  }
}
