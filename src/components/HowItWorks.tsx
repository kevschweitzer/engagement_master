const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Install the Extension',
      description: 'Add the free Chrome extension in one click. No account required to get started — just install and go.'
    },
    {
      number: '02',
      title: 'Configure Your Voice',
      description: 'Set up your identity, writing style, and preferences. Tell the AI who you are and how you like to communicate.'
    },
    {
      number: '03',
      title: 'Generate & Post',
      description: 'Click to generate a reply, tweak it if needed, and post. The AI learns from your edits to get better over time.'
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-50/50 to-slate-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">How It Works</span>
        </h2>
        <h3 className="text-2xl font-semibold text-center mb-4 text-slate-700">
          Up and Running in Minutes
        </h3>
        <p className="text-center text-slate-600 mb-16 max-w-2xl mx-auto">
          No complex setup. No learning curve. Just install, configure, and start creating better replies immediately.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all border border-primary-100">
              <div className="text-7xl font-extrabold gradient-text mb-6 opacity-20">{step.number}</div>
              <h4 className="text-2xl font-bold mb-4 text-slate-800">{step.title}</h4>
              <p className="text-slate-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks

