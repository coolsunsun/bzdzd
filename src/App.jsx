import React from 'react'
import { BrowserRouter, HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import SettingList from './pages/SettingList'
import VisualQuery from './pages/VisualQuery'
import GridTopology from './pages/GridTopology'
import PrototypeHub from './pages/PrototypeHub'

// 简单的错误边界组件
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, color: 'red' }}>
          <h2>❌ 页面崩溃了</h2>
          <pre>{this.state.error && this.state.error.toString()}</pre>
        </div>
      );
    }

    return this.props.children; 
  }
}

function App() {
  const isFile = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:'
  const Router = isFile ? HashRouter : BrowserRouter
  const routerProps = isFile ? {} : { future: { v7_startTransition: true, v7_relativeSplatPath: true } }

  return (
    <Router {...routerProps}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/list" replace />} />
          <Route 
            path="list" 
            element={
              <ErrorBoundary>
                <SettingList />
              </ErrorBoundary>
            } 
          />
          <Route path="settings" element={<Navigate to="/list" replace />} />
          <Route 
            path="visual" 
            element={
              <ErrorBoundary>
                <VisualQuery />
              </ErrorBoundary>
            } 
          />
          <Route 
            path="topology" 
            element={
              <ErrorBoundary>
                <GridTopology />
              </ErrorBoundary>
            } 
          />
          <Route
            path="prototype"
            element={
              <ErrorBoundary>
                <PrototypeHub />
              </ErrorBoundary>
            }
          />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
