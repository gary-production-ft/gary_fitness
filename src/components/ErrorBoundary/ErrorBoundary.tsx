import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
  fallbackMessage?: string;
  onReset?: () => void;
  showHomeButton?: boolean;
  compact?: boolean;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

function isChunkLoadError(error: Error): boolean {
  const msg = error?.message || '';
  return (
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Importing a module script failed') ||
    msg.includes('Loading chunk') ||
    msg.includes('error loading dynamically imported module')
  );
}

export class ErrorBoundary extends Component<Props, State> {
  public override state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('GARY ErrorBoundary caught an unhandled error:', error, errorInfo);

    // Recover automatically once when a stale browser tab requests an old deployment chunk
    if (isChunkLoadError(error)) {
      try {
        const key = 'gary_chunk_reload_at';
        const last = Number(sessionStorage.getItem(key) || '0');
        if (Date.now() - last > 15000) {
          sessionStorage.setItem(key, String(Date.now()));
          window.location.reload();
        }
      } catch {
        // Ignore storage errors in private browsing
      }
    }
  }

  private handleRetry = () => {
    if (this.props.onReset) {
      this.props.onReset();
    }
    this.setState({ hasError: false, error: null });
  };

  private handleGoHome = () => {
    window.location.href = '/';
  };

  public override render() {
    if (this.state.hasError) {
      if (this.props.compact) {
        return (
          <div
            role="alert"
            className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center bg-[#0C0C0F] text-[#F6F6F2]"
          >
            <AlertTriangle className="w-6 h-6 text-[#C6FF00] mb-2" />
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#9898A4] mb-3">
              {this.props.fallbackTitle || '3D PREVIEW UNAVAILABLE'}
            </p>
            <button
              type="button"
              onClick={this.handleRetry}
              className="px-4 py-2 rounded-full bg-[#C6FF00]/15 border border-[#C6FF00]/40 text-[#C6FF00] font-mono-tech text-[10px] uppercase tracking-wider"
            >
              Reload Stage
            </button>
          </div>
        );
      }

      return (
        <div
          role="alert"
          aria-live="assertive"
          className="min-h-[280px] w-full flex items-center justify-center p-6 bg-[#060608] text-[#F6F6F2]"
        >
          <div className="max-w-md w-full bezel-shell">
            <div className="bezel-core p-6 sm:p-8 text-center relative overflow-hidden">
              <div className="w-12 h-12 rounded-full bg-[#C6FF00]/10 border border-[#C6FF00]/30 flex items-center justify-center mx-auto mb-4 text-[#C6FF00]">
                <AlertTriangle className="w-6 h-6" />
              </div>

              <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wider text-[#F6F6F2] mb-2">
                {this.props.fallbackTitle || 'TEMPORARY DISPLAY ERROR'}
              </h3>

              <p className="text-xs sm:text-sm text-[#9898A4] mb-6 leading-relaxed">
                {this.props.fallbackMessage ||
                  'An unexpected error occurred while rendering this section. Your training data is safe.'}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={this.handleRetry}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#C6FF00] hover:bg-[#D9FF4D] text-[#060608] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retry</span>
                </button>

                {this.props.showHomeButton !== false && (
                  <button
                    type="button"
                    onClick={this.handleGoHome}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span>Back to Home</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
