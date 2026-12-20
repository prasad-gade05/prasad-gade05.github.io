import { Component } from "react";

/**
 * Catches errors thrown by lazy-loaded chunks (e.g. stale Vite asset hashes
 * after a redeploy while a page sits in back-forward cache) and reloads the
 * page so the browser fetches the current chunk set.
 *
 * Reload is guarded by sessionStorage so a repeatedly-failing chunk cannot
 * cause an infinite reload loop.
 */
export class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    const isChunkLoadError =
      error &&
      error.message &&
      /(Failed to fetch|dynamic import|import\(\)|ChunkLoadError)/.test(error.message);

    if (isChunkLoadError && sessionStorage.getItem("chunk-error-reloaded") !== "1") {
      sessionStorage.setItem("chunk-error-reloaded", "1");
      window.location.reload();
    }
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}
