const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient Base - Tech inspired */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100" />
      
      {/* Neural Network Grid (AI/ML) */}
      <div className="absolute inset-0 opacity-[0.07]" style={{
        backgroundImage: 'linear-gradient(#4f46e5 1.5px, transparent 1.5px), linear-gradient(to right, #4f46e5 1.5px, transparent 1.5px)',
        backgroundSize: '60px 60px'
      }} />

      {/* Diagonal Code Lines (Full Stack) */}
      <div className="absolute inset-0 opacity-[0.04]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="code-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <text x="5" y="20" fontSize="10" fill="#6366f1" fontFamily="monospace" opacity="0.6">{'<div>'}</text>
              <text x="5" y="40" fontSize="10" fill="#8b5cf6" fontFamily="monospace" opacity="0.6">{'const'}</text>
              <text x="5" y="60" fontSize="10" fill="#6366f1" fontFamily="monospace" opacity="0.6">{'function'}</text>
              <text x="5" y="80" fontSize="10" fill="#8b5cf6" fontFamily="monospace" opacity="0.6">{'import'}</text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#code-pattern)" />
        </svg>
      </div>

      {/* AI Brain Network - Top Right */}
      <svg className="absolute top-10 right-10 w-80 h-80 opacity-[0.08]" viewBox="0 0 200 200">
        {/* Neural nodes */}
        <circle cx="50" cy="50" r="4" fill="#6366f1" />
        <circle cx="100" cy="30" r="4" fill="#8b5cf6" />
        <circle cx="150" cy="50" r="4" fill="#6366f1" />
        <circle cx="50" cy="100" r="4" fill="#8b5cf6" />
        <circle cx="100" cy="100" r="5" fill="#4f46e5" />
        <circle cx="150" cy="100" r="4" fill="#8b5cf6" />
        <circle cx="50" cy="150" r="4" fill="#6366f1" />
        <circle cx="100" cy="170" r="4" fill="#8b5cf6" />
        <circle cx="150" cy="150" r="4" fill="#6366f1" />
        
        {/* Connections */}
        <line x1="50" y1="50" x2="100" y2="100" stroke="#6366f1" strokeWidth="1.5" />
        <line x1="100" y1="30" x2="100" y2="100" stroke="#8b5cf6" strokeWidth="1.5" />
        <line x1="150" y1="50" x2="100" y2="100" stroke="#6366f1" strokeWidth="1.5" />
        <line x1="50" y1="100" x2="100" y2="100" stroke="#8b5cf6" strokeWidth="1.5" />
        <line x1="150" y1="100" x2="100" y2="100" stroke="#8b5cf6" strokeWidth="1.5" />
        <line x1="50" y1="150" x2="100" y2="100" stroke="#6366f1" strokeWidth="1.5" />
        <line x1="100" y1="170" x2="100" y2="100" stroke="#8b5cf6" strokeWidth="1.5" />
        <line x1="150" y1="150" x2="100" y2="100" stroke="#6366f1" strokeWidth="1.5" />
      </svg>

      {/* Data Visualization Chart - Bottom Left */}
      <svg className="absolute bottom-20 left-10 w-64 h-48 opacity-[0.08]" viewBox="0 0 200 150">
        {/* Bar chart */}
        <rect x="20" y="90" width="20" height="50" fill="#6366f1" rx="2" />
        <rect x="50" y="60" width="20" height="80" fill="#8b5cf6" rx="2" />
        <rect x="80" y="75" width="20" height="65" fill="#6366f1" rx="2" />
        <rect x="110" y="40" width="20" height="100" fill="#8b5cf6" rx="2" />
        <rect x="140" y="55" width="20" height="85" fill="#6366f1" rx="2" />
        <rect x="170" y="30" width="20" height="110" fill="#8b5cf6" rx="2" />
        
        {/* Trend line */}
        <polyline 
          points="30,100 60,70 90,85 120,50 150,65 180,40" 
          fill="none" 
          stroke="#4f46e5" 
          strokeWidth="2"
          strokeDasharray="4,4"
        />
      </svg>

      {/* GitHub/Open Source Contribution Graph - Top Left */}
      <div className="absolute top-20 left-10 opacity-[0.06]">
        <div className="grid grid-cols-12 gap-1">
          {[...Array(84)].map((_, i) => {
            const intensity = Math.random()
            let color = '#e5e7eb'
            if (intensity > 0.7) color = '#4f46e5'
            else if (intensity > 0.5) color = '#6366f1'
            else if (intensity > 0.3) color = '#8b5cf6'
            else if (intensity > 0.1) color = '#a5b4fc'
            
            return (
              <div
                key={i}
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: color }}
              />
            )
          })}
        </div>
      </div>

      {/* Hackathon Trophy Icon - Floating */}
      <div className="absolute top-1/3 right-1/4 opacity-[0.05]">
        <svg width="100" height="100" viewBox="0 0 24 24" fill="none">
          <path d="M6 9C6 10.5913 6.63214 12.1174 7.75736 13.2426C8.88258 14.3679 10.4087 15 12 15C13.5913 15 15.1174 14.3679 16.2426 13.2426C17.3679 12.1174 18 10.5913 18 9" stroke="#6366f1" strokeWidth="2"/>
          <path d="M12 15V19M12 19H8M12 19H16M6 9H4C3.46957 9 2.96086 8.78929 2.58579 8.41421C2.21071 8.03914 2 7.53043 2 7V5C2 4.46957 2.21071 3.96086 2.58579 3.58579C2.96086 3.21071 3.46957 3 4 3H6M18 9H20C20.5304 9 21.0391 8.78929 21.4142 8.41421C21.7893 8.03914 22 7.53043 22 7V5C22 4.46957 21.7893 3.96086 21.4142 3.58579C21.0391 3.21071 20.5304 3 20 3H18" stroke="#6366f1" strokeWidth="2"/>
          <rect x="6" y="3" width="12" height="6" stroke="#6366f1" strokeWidth="2"/>
          <path d="M8 22H16" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>

      {/* Database Cylinder - Middle Right */}
      <svg className="absolute top-1/2 right-16 w-24 h-32 opacity-[0.06]" viewBox="0 0 60 80">
        <ellipse cx="30" cy="15" rx="25" ry="8" fill="none" stroke="#6366f1" strokeWidth="2"/>
        <line x1="5" y1="15" x2="5" y2="45" stroke="#6366f1" strokeWidth="2"/>
        <line x1="55" y1="15" x2="55" y2="45" stroke="#6366f1" strokeWidth="2"/>
        <ellipse cx="30" cy="45" rx="25" ry="8" fill="none" stroke="#8b5cf6" strokeWidth="2"/>
        <line x1="5" y1="45" x2="5" y2="65" stroke="#8b5cf6" strokeWidth="2"/>
        <line x1="55" y1="45" x2="55" y2="65" stroke="#8b5cf6" strokeWidth="2"/>
        <ellipse cx="30" cy="65" rx="25" ry="8" fill="none" stroke="#6366f1" strokeWidth="2"/>
      </svg>

      {/* React/Component Brackets - Bottom Right */}
      <div className="absolute bottom-32 right-20 opacity-[0.05] text-6xl font-bold text-indigo-600">
        {'</>'}
      </div>

      {/* ML Model Layers Visualization */}
      <svg className="absolute top-1/2 left-1/4 w-48 h-32 opacity-[0.06]" viewBox="0 0 150 100">
        <rect x="10" y="20" width="15" height="60" fill="#6366f1" rx="2"/>
        <rect x="35" y="15" width="15" height="70" fill="#8b5cf6" rx="2"/>
        <rect x="60" y="10" width="15" height="80" fill="#6366f1" rx="2"/>
        <rect x="85" y="15" width="15" height="70" fill="#8b5cf6" rx="2"/>
        <rect x="110" y="20" width="15" height="60" fill="#6366f1" rx="2"/>
        
        {/* Connections between layers */}
        <line x1="25" y1="50" x2="35" y2="50" stroke="#4f46e5" strokeWidth="1" opacity="0.5"/>
        <line x1="50" y1="50" x2="60" y2="50" stroke="#4f46e5" strokeWidth="1" opacity="0.5"/>
        <line x1="75" y1="50" x2="85" y2="50" stroke="#4f46e5" strokeWidth="1" opacity="0.5"/>
        <line x1="100" y1="50" x2="110" y2="50" stroke="#4f46e5" strokeWidth="1" opacity="0.5"/>
      </svg>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-gradient-to-tl from-blue-200/30 to-cyan-200/30 rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '10s', animationDelay: '2s' }} />

      {/* Floating Code Symbols */}
      <div className="absolute inset-0 overflow-hidden">
        {['{ }', '[ ]', '( )', '<>', 'fn', 'AI', 'ML', 'API', 'DB'].map((symbol, i) => (
          <div
            key={i}
            className="absolute text-indigo-400/20 font-mono font-bold text-xl"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            {symbol}
          </div>
        ))}
      </div>

      {/* Data Points Flowing */}
      <div className="absolute inset-0">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-indigo-400 rounded-full opacity-30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `ping ${2 + Math.random() * 3}s cubic-bezier(0, 0, 0.2, 1) infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Binary Code Rain Effect (subtle) */}
      <div className="absolute inset-0 opacity-[0.03] font-mono text-xs text-indigo-600">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${i * 5}%`,
              animation: `fall ${10 + Math.random() * 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          >
            {Array.from({ length: 20 }, () => Math.random() > 0.5 ? '1' : '0').join(' ')}
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes fall {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
      `}</style>
    </div>
  )
}

export default Background
