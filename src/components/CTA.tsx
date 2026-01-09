const CTA = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-primary-800/90 to-primary-900"></div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
          Ready to Stop Overthinking Your Replies?
        </h2>
        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          Join thousands of creators, founders, and professionals using Engagement Master to engage smarter on X. Be the first to know when we launch.
        </p>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-white text-primary-700 px-8 py-4 rounded-xl text-lg font-bold hover:bg-primary-50 hover:scale-105 transition-all shadow-xl"
        >
          Join the Waitlist
        </button>
        <p className="mt-6 text-sm text-primary-200">
          No credit card required. Cancel anytime.
        </p>
      </div>
    </section>
  )
}

export default CTA

