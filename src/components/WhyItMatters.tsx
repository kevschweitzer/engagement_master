const WhyItMatters = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">Make an audience and distribute faster</span>
        </h2>
        <p className="text-xl text-slate-600 text-center max-w-3xl mx-auto mb-12">
          If you want to distribute your Saas, app, or just want to get paid by X, we help you do it faster.
        </p>
        <div className="max-w-4xl mx-auto mt-16">
          <div className="relative h-96 bg-gradient-to-br from-primary-50/50 to-blue-50/30 rounded-2xl p-8 pl-12 border border-primary-100">
            {/* Y-axis label */}
            <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 origin-center">
              <span className="text-sm font-semibold text-slate-600">Audience</span>
            </div>
            
            <svg className="w-full h-full" viewBox="0 0 400 250" preserveAspectRatio="none">
              {/* Grid lines */}
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="1" />
                  <stop offset="100%" stopColor="#1e40af" stopOpacity="1" />
                </linearGradient>
              </defs>
              
              {/* Horizontal grid lines */}
              <line x1="40" y1="200" x2="360" y2="200" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="40" y1="150" x2="360" y2="150" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="40" y1="100" x2="360" y2="100" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="40" y1="50" x2="360" y2="50" stroke="#e2e8f0" strokeWidth="1" />
              
              {/* Growing line */}
              <path
                d="M 40 200 Q 120 170, 160 140 T 240 90 T 320 50 T 360 30"
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              
              {/* Data points */}
              <circle cx="40" cy="200" r="5" fill="#2563eb" />
              <circle cx="120" cy="140" r="5" fill="#2563eb" />
              <circle cx="200" cy="90" r="5" fill="#2563eb" />
              <circle cx="280" cy="50" r="5" fill="#2563eb" />
              <circle cx="360" cy="30" r="5" fill="#2563eb" />
            </svg>
            
            {/* Labels */}
            <div className="absolute bottom-2 left-12 right-0 flex justify-between pr-8">
              <span className="text-xs text-slate-500 font-medium">Week 1</span>
              <span className="text-xs text-slate-500 font-medium">Week 2</span>
              <span className="text-xs text-slate-500 font-medium">Week 3</span>
              <span className="text-xs text-slate-500 font-medium">Week 4</span>
              <span className="text-xs text-slate-500 font-medium">Now</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyItMatters

