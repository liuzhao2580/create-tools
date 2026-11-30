import { Component, Suspense, type ReactNode } from 'react'

export class RouteContent extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return <div role="alert">
        <p>工具加载失败。</p>
        <button type="button" onClick={() => window.location.reload()}>重新加载</button>
      </div>
    }

    return <Suspense fallback={<p role="status">正在加载工具…</p>}>
      {this.props.children}
    </Suspense>
  }
}
