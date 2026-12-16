import { Component, type ReactNode } from 'react'
import { LoadErrorPage } from './ErrorPage'

// Prinde erorile de randare neașteptate și arată pagina de eroare stilizată în loc de ecran alb.
export default class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null }
  static getDerivedStateFromError(error: Error) { return { error } }
  componentDidCatch(error: Error) { console.error('[soyu] eroare de randare', error) }
  render() { return this.state.error ? <LoadErrorPage detail={this.state.error.message} /> : this.props.children }
}
