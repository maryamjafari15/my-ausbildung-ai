import Link from "next/link";

const FinalCTA = () => {
  return (
    <section className='px-6 py-20 md:py-28'>
      <div className='mx-auto max-w-6xl  px-4 py-12 text-center sm:px-12 md:py-24'>
        <div className='mx-auto max-w-3xl'>
          <span className='text-sm font-semibold tracking-wide text-emerald-900'>
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h2 className='mt-6 text-4xl font-semibold leading-tight tracking-tight text-[#CBE2B4] sm:text-5xl md:text-6xl'>
            Make Your
            <span className='block text-[#4c7721] '>Ausbildung Journey</span>
            Easier.
          </h2>

          <p className='mx-auto mt-6 max-w-xl text-base leading-8 text-gray-700 sm:text-lg'>
            Keep your applications organized, prepare your documents, and move
            one step closer to your future in Germany.
          </p>

          <div className='mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row'>
            <Link
              href='/sign-up'
              className='inline-flex w-full items-center justify-center rounded-xl bg-[#4c7721] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-950 sm:w-auto'
            >
              Get Started for Free
              <span className='ml-3 text-lg' aria-hidden='true'>
                →
              </span>
            </Link>

            <Link
              href='/sign-in'
              className='inline-flex w-full items-center justify-center rounded-xl border border-[#4c7721] bg-white px-8 py-4 text-sm font-semibold text-emerald-950 transition-colors hover:bg-gray-50 sm:w-auto'
            >
              Sign In
            </Link>
          </div>

          <p className='mt-7 text-sm text-gray-600'>
            Free to get started. Take control of your journey.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
