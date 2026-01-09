const Hero = () => {
  return (
    <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 via-transparent to-purple-50/30"></div>
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-balance">
          <span className="gradient-text">Want to grow on X?</span>
          <br />
          <span className="text-slate-800">Engagement is the key
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-3xl mx-auto text-balance leading-relaxed">
          Plan your growth goals and <em className="text-primary-600 font-semibold">track your progress. </em><br/>
          Receive AI suggestions on what to do next and <strong className="text-slate-800">make growing a game</strong>
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-2xl mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 w-full sm:w-auto px-6 py-4 rounded-xl text-lg border-2 border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-400 bg-white/90 backdrop-blur-sm text-slate-800 placeholder-slate-400"
          />
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="gradient-bg text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-xl hover:scale-105 transition-all shadow-lg whitespace-nowrap"
          >
            Join the Waitlist
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero

