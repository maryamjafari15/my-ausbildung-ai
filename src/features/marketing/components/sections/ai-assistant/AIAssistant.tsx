const AIAssistant = () => {
  return (
    <section
      id='ai-assistant'
      className='relative isolate overflow-hidden px-6 py-24 md:py-32'
    >
      {/* Section Background Glow */}
      {/* Center Purple Glow */}
      <div className='pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-300/30 blur-[130px]' />

      <div className='mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-16'>
        {/* Left Content */}
        <div className='max-w-xl space-y-6'>
          <span className='inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/70 px-4 py-1.5 text-sm font-medium text-purple-700'>
            <span className='h-2 w-2 rounded-full bg-purple-500' />
            AI Powered
          </span>

          <h2 className='text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl md:text-5xl'>
            Your AI Companion for Ausbildung
          </h2>

          <p className='text-base leading-7 text-gray-500 sm:text-lg'>
            Get personalized guidance and make your journey to Germany easier
            with an AI assistant designed specifically for your Ausbildung
            journey.
          </p>

          <div className='flex flex-wrap items-center gap-3 pt-2'>
            <span className='text-sm font-medium text-gray-600'>
              Your journey, made smarter.
            </span>
          </div>
        </div>

        {/* Right Preview */}
        <div className='relative'>
          {/* Image Glow */}
          <div className='absolute inset-0 scale-90 rounded-full  ' />

          {/* Image Placeholder */}
          <div className='relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-white/80 bg-white/80  backdrop-blur-sm'>
            <div className='text-center'>
              <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100'>
                <span className='text-3xl text-purple-600'>✦</span>
              </div>

              <p className='font-medium text-gray-700'>AI Assistant Preview</p>

              <p className='mt-2 text-sm text-gray-400'>
                Product image will be added later
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;
