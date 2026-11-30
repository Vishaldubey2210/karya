import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-xl px-4 py-24 text-center">
          <h1 className="font-display text-2xl font-bold text-[#111827]">Something went wrong</h1>
          <p className="mt-2 text-sm text-[#667085]">
            Please refresh the page to continue shopping.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-lg bg-[#101828] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3867F5]"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

