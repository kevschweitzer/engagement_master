const WhyDifferent = () => {
  const points = [

    {
      title: 'Consistency',
      description: 'Consistency may be difficult to maintain. Engagement Master helps you stay consistent by tracking your goals.'
    },
    {
      title: 'Based on Yourself',
      description: 'Engagement Master will suggest profiles and posts to engage regarding who you follow, how you speak and how you interact.'
    },
    {
      title: 'Real Time',
      description: 'When you navigate you may find a good engagement opportunity but not soon enough to be one of the first ones. Engagement Master detects those opportunities and notifies you to make you win.'
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-primary-50/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">Why you need Engagement Master?</span>
        </h2>
        <p className="text-xl text-slate-600 text-center mb-16 max-w-3xl mx-auto">
          Navigating through X to find opportunities to engage take a lot of time. Engagement Master helps you find the best opportunities and helps you engage with them.
        </p>
        <div className="flex flex-col gap-12">
          <div className="flex justify-center">
            <div className="relative w-full max-w-5xl">
              <img 
                src="/engagementMaster.png" 
                alt="Engagement Master website interface showing goals and progress tracking"
                className="w-full h-auto rounded-2xl shadow-2xl object-contain"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {points.map((point, index) => (
              <div key={index} className="bg-white p-7 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition-all border border-primary-100">
                <h3 className="text-xl font-bold mb-3 text-slate-800">{point.title}</h3>
                <p className="text-slate-600 leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyDifferent

