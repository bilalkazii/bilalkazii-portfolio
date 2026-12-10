"use client";

import {
  Component,
  type ErrorInfo,
  type ReactNode,
} from "react";

type JourneyErrorBoundaryProps = {
  children: ReactNode;
  fallback: ReactNode;
  onError: () => void;
};

type JourneyErrorBoundaryState = {
  hasError: boolean;
};

export class JourneyErrorBoundary extends Component<
  JourneyErrorBoundaryProps,
  JourneyErrorBoundaryState
> {
  state: JourneyErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): JourneyErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    void error;
    void info;
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}
