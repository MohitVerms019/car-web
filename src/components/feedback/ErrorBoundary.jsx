import { Component } from 'react';
import SceneFallback from './SceneFallback';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <SceneFallback
          title={this.props.title || '3D Scene Unavailable'}
          message={
            this.props.message ||
            'WebGL rendering encountered an unexpected error on this device. You can still explore specifications, gallery studies, and brand documentation.'
          }
          onRetry={() => this.setState({ hasError: false, error: null })}
        />
      );
    }

    return this.props.children;
  }
}
