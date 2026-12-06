import Link from "next/link";

export default function SignInPage() {
  return (
    <div>
      <p className='text-sm font-semibold text-blue-primary mb-2'>
        Welcome back!
      </p>

      <h1 className='text-3xl font-bold text-foreground'>
        Sign in to your account
      </h1>

      <p className='text-sm text-muted-foreground mt-2 mb-8'>
        Enter your details to access your dashboard.
      </p>

      <form className='space-y-5'>
        {/* Email */}
        <div>
          <label className='block text-sm font-medium text-foreground mb-2'>
            Email address
          </label>

          <input
            type='email'
            placeholder='Enter your email'
            required
            className='w-full h-11 px-4 rounded-lg border bg-card text-sm text-card-foreground placeholder:text-muted-foreground outline-none transition focus:border-blue-primary focus:ring-2 focus:ring-blue-soft'
          />
        </div>

        {/* Password */}
        <div>
          <div className='flex items-center justify-between mb-2'>
            <label className='text-sm font-medium text-foreground'>
              Password
            </label>

            <Link
              href='/forgot-password'
              className='text-xs font-medium text-blue-primary hover:text-blue-hover'
            >
              Forgot password?
            </Link>
          </div>

          <input
            type='password'
            placeholder='Enter your password'
            required
            className='w-full h-11 px-4 rounded-lg border  border-gray-200 bg-card text-sm text-card-foreground placeholder:text-muted-foreground outline-none transition focus:border-blue-primary focus:ring-2 focus:ring-blue-soft'
          />
        </div>

        {/* Remember me */}
        <div className='flex items-center gap-2'>
          <input
            id='remember'
            type='checkbox'
            className='w-4 h-4 accent-blue-deep rounded'
          />

          <label htmlFor='remember' className='text-sm text-muted-foreground'>
            Remember me
          </label>
        </div>

        {/* Submit */}
        <button
          type='button'
          className='w-full h-11 rounded-lg bg-blue-deep text-white text-sm font-semibold hover:bg-blue-hover transition shadow-sm'
        >
          Sign In
        </button>
      </form>

      <div className='relative my-7'>
        <div className='absolute inset-0 flex items-center'>
          <div className='w-full border-t border-gray-200' />
        </div>

        <div className='relative flex justify-center'>
          <span className='bg-card px-3 text-xs text-muted-foreground'>OR</span>
        </div>
      </div>

      <button
        type='button'
        className='w-full h-11 border border-blue-muted rounded-lg text-sm font-medium text-blue-deep bg-card hover:bg-blue-soft transition'
      >
        Continue with Google
      </button>

      <p className='text-sm text-center text-gray-500 mt-8'>
        Don&apos;t have an account?{" "}
        <Link
          href='/sign-up'
          className='font-semibold text-blue-primary hover:text-blue-hover transition'
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
