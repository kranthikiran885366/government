import React, { ReactNode, ReactElement } from 'react';
import { AlertTriangle } from 'lucide-react';
import Button from './ui/Button';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactElement {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-slate-50">
          <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-red-100 rounded-full">
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Oops! Something went wrong</h1>
            <p className="text-slate-600 mb-6">
              We encountered an error while rendering this page. Please try refreshing or go back to the dashboard.
            </p>
            {this.state.error && (
              <details className="mb-6 text-left bg-slate-50 p-4 rounded text-sm text-slate-600 max-h-32 overflow-y-auto">
                <summary className="cursor-pointer font-medium text-slate-800">Error details</summary>
                <pre className="mt-2 whitespace-pre-wrap break-words">{this.state.error.toString()}</pre>
              </details>
            )}
            <div className="flex gap-3">
              <Button
                variant="primary"
                className="flex-1"
                onClick={this.handleReset}
              >
                Try Again
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => (window.location.href = '/')}
              >
                Go to Dashboard
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children as ReactElement;
  }
}

export default ErrorBoundary;
