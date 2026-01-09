const Pricing = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Get started with basic features',
      features: [
        'Create goals',
        'Automatic goal tracking',
        'Growth dashboard'
      ],
      cta: 'Join the Waitlist',
      highlight: false
    },
    {
      name: 'Pro',
      price: '$22/month',
      description: 'For growth compromised users',
      badge: 'Popular',
      billing: 'Billed annually ($264/year)',
      features: [
        'All in free',
        'Get AI suggestions to engage',
        'Find real time opportunities',
        'Generate posts faster and personalized with AI'
      ],
      cta: 'Join the Waitlist',
      highlight: true
    }
  ]

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-primary-50/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">Pricing</span>
        </h2>
        <p className="text-xl text-slate-600 text-center mb-12">
          Let's make pricing simple
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border ${
                plan.highlight 
                  ? 'ring-2 ring-primary-500 scale-105 border-primary-200' 
                  : 'border-primary-100'
              }`}
            >
              {plan.badge && (
                <div className="inline-block gradient-bg text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
                  {plan.badge}
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2 text-slate-800">{plan.name}</h3>
              <p className="text-slate-600 mb-4">{plan.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold gradient-text">{plan.price}</span>
                {plan.billing && (
                  <p className="text-sm text-slate-500 mt-1">{plan.billing}</p>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <span className="text-primary-600 mr-2 font-bold">✓</span>
                    <span className="text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`w-full py-3.5 rounded-xl font-semibold transition-all ${
                  plan.highlight
                    ? 'gradient-bg text-white hover:shadow-lg hover:scale-105'
                    : 'bg-primary-50 text-primary-700 hover:bg-primary-100 border border-primary-200'
                }`}
              >
                {plan.cta}
              </button>
              {plan.name !== 'Free' && (
                <p className="text-sm text-slate-500 text-center mt-4">Cancel anytime</p>
              )}
              {plan.name === 'Free' && (
                <p className="text-sm text-slate-500 text-center mt-4">No credit card required</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing

