import Link from "next/link";

export default function SignInPage() {
  return (
    <div>
      <p className='text-sm font-semibold text-indigo-600 mb-2'>
        Welcome back 👋
      </p>

      <h1 className='text-3xl font-bold text-gray-900'>
        Sign in to your account
      </h1>

      <p className='text-sm text-gray-500 mt-2 mb-8'>
        Enter your details to access your dashboard.
      </p>

      <form className='space-y-5'>
        {/* Email */}
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Email address
          </label>

          <input
            type='email'
            placeholder='Enter your email'
            required
            className='w-full h-11 px-4 rounded-lg border border-gray-200 bg-white text-sm text-gray-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
          />
        </div>

        {/* Password */}
        <div>
          <div className='flex items-center justify-between mb-2'>
            <label className='text-sm font-medium text-gray-700'>
              Password
            </label>

            <Link
              href='/forgot-password'
              className='text-xs font-medium text-indigo-600 hover:text-indigo-700'
            >
              Forgot password?
            </Link>
          </div>

          <input
            type='password'
            placeholder='Enter your password'
            required
            className='w-full h-11 px-4 rounded-lg border border-gray-200 bg-white text-sm text-gray-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
          />
        </div>

        {/* Remember me */}
        <div className='flex items-center gap-2'>
          <input
            id='remember'
            type='checkbox'
            className='w-4 h-4 accent-indigo-600 rounded'
          />

          <label htmlFor='remember' className='text-sm text-gray-600'>
            Remember me
          </label>
        </div>

        {/* Submit */}
        <button
          type='button'
          className='w-full h-11 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition shadow-sm'
        >
          Sign In
        </button>
      </form>

      <div className='relative my-7'>
        <div className='absolute inset-0 flex items-center'>
          <div className='w-full border-t border-gray-200' />
        </div>

        <div className='relative flex justify-center'>
          <span className='bg-white px-3 text-xs text-gray-400'>OR</span>
        </div>
      </div>

      <button
        type='button'
        className='w-full h-11 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition'
      >
        Continue with Google
      </button>

      <p className='text-sm text-center text-gray-500 mt-8'>
        Don&apos;t have an account?{" "}
        <Link
          href='/sign-up'
          className='font-semibold text-indigo-600 hover:text-indigo-700'
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
