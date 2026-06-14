import React from 'react';

export class SectionErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error(`Error caught in section [${this.props.sectionName}]:`, error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="py-24 flex flex-col items-center justify-center relative overflow-hidden min-h-[300px]">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(255,213,79,0.02) 0%, transparent 70%)',
            }}
          />
          <div className="relative z-10 card-glass p-8 max-w-lg text-center rounded-2xl mx-4">
            <span className="text-3xl mb-3 block text-yellow-400">✦</span>
            <h3
              className="text-lg font-bold mb-2"
              style={{ fontFamily: 'Poppins', color: '#FFD54F' }}
            >
              {this.props.sectionName || 'Section'} Content Unavailable
            </h3>
            <p
              className="text-xs leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter' }}
            >
              Maaf, terjadi kesalahan saat memuat bagian ini. Kami sedang memperbaikinya.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
