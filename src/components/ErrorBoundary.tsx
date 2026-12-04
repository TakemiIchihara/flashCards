import { Component, type ReactNode } from 'react'

// Shows `fallback` instead of a blank page when something below throws,
// e.g. a deck's cards fail to download because the connection dropped
export class ErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: unknown) {
    console.error(error)
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}
