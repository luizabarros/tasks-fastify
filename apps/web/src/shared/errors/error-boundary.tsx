'use client'

import { Component, type ReactNode } from 'react'
import { AppError } from './app-error'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: AppError | null
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: unknown): State {
    return {
      hasError: true,
      error: AppError.fromUnknown(error),
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex min-h-screen items-center justify-center">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-red-600">Something went wrong</h2>
              <p className="mt-2 text-sm text-gray-500">{this.state.error?.message}</p>
            </div>
          </div>
        )
      )
    }

    return this.props.children
  }
}