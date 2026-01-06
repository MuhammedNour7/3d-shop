import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', color: 'red', background: 'white', height: '100vh' }}>
          <h1>Bir hata var !</h1>
          <pre>{this.state.error.toString()}</pre>
          <button onClick={() => window.location.reload()}>Sayfayı yeniden yükle</button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
