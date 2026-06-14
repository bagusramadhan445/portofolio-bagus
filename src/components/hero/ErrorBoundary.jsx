import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("3D Scene Error Boundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

export function HeroFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Central glowing orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full opacity-30 animate-pulse-slow"
        style={{
          background: 'radial-gradient(circle, rgba(255,213,79,0.2) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      {/* Secondary glowing orbs */}
      <div
        className="absolute top-[30%] left-[20%] w-[200px] h-[200px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(97,218,251,0.2) 0%, transparent 70%)',
          filter: 'blur(30px)',
          animation: 'float-slow 8s ease-in-out infinite alternate',
        }}
      />
      <div
        className="absolute bottom-[30%] right-[20%] w-[250px] h-[250px] rounded-full opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(255,121,198,0.15) 0%, transparent 70%)',
          filter: 'blur(35px)',
          animation: 'float-slow 12s ease-in-out infinite alternate-reverse',
        }}
      />
      {/* CSS keyframe styles */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.25; transform: translate(-50%, -50%) scale(0.95); }
          50% { opacity: 0.35; transform: translate(-50%, -50%) scale(1.05); }
        }
        @keyframes float-slow {
          0% { transform: translateY(0px) rotate(0deg); }
          100% { transform: translateY(-20px) rotate(10deg); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
