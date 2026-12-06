import Link from "next/link";

export default function SignUpPage() {
  return (
    <div>
      <p className='text-sm font-semibold text-blue-primary mb-2'>
        Get started!
      </p>

      <h1 className='text-3xl font-bold text-foreground'>Create an account</h1>

      <p className='text-sm text-muted-foreground mt-2 mb-7'>
        Start organizing your journey to Germany today.
      </p>

      <form className='space-y-4'>
        {/* Full Name */}
        <div className='grid grid-cols-2 gap-3'>
          <div>
            <label className='block text-sm font-medium text-foreground mb-2'>
              First name
            </label>

            <input
              type='text'
              placeholder='First name'
              required
              className='w-full h-11 px-3 rounded-lg border border-border bg-card text-sm text-card-foreground placeholder:text-muted-foreground outline-none transition focus:border-blue-primary focus:ring-2 focus:ring-blue-soft'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-foreground mb-2'>
              Last name
            </label>

            <input
              type='text'
              placeholder='Last name'
              required
              className='w-full h-11 px-3 rounded-lg border border-border bg-card text-sm text-card-foreground placeholder:text-muted-foreground outline-none transition focus:border-blue-primary focus:ring-2 focus:ring-blue-soft'
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className='block text-sm font-medium text-foreground mb-2'>
            Email address
          </label>

          <input
            type='email'
            placeholder='Enter your email'
            required
            className='w-full h-11 px-4 rounded-lg border border-border bg-card text-sm text-card-foreground placeholder:text-muted-foreground outline-none transition focus:border-blue-primary focus:ring-2 focus:ring-blue-soft'
          />
        </div>

        {/* Password */}
        <div>
          <label className='block text-sm font-medium text-foreground mb-2'>
            Password
          </label>

          <input
            type='password'
            placeholder='Create a password'
            required
            minLength={8}
            className='w-full h-11 px-4 rounded-lg border border-border bg-card text-sm text-card-foreground placeholder:text-muted-foreground outline-none transition focus:border-blue-primary focus:ring-2 focus:ring-blue-soft'
          />

          <p className='text-xs text-muted-foreground mt-2'>
            Use at least 8 characters.
          </p>
        </div>

        {/* Confirm Password */}
        <div>
          <label className='block text-sm font-medium text-foreground mb-2'>
            Confirm password
          </label>

          <input
            type='password'
            placeholder='Confirm your password'
            required
            minLength={8}
            className='w-full h-11 px-4 rounded-lg border border-border bg-card text-sm text-card-foreground placeholder:text-muted-foreground outline-none transition focus:border-blue-primary focus:ring-2 focus:ring-blue-soft'
          />
        </div>

        {/* Terms */}
        <div className='flex items-start gap-2 pt-1'>
          <input
            id='terms'
            type='checkbox'
            required
            className='w-4 h-4 mt-0.5 accent-blue-deep cursor-pointer'
          />

          <label
            htmlFor='terms'
            className='text-xs text-muted-foreground leading-5 cursor-pointer'
          >
            I agree to the{" "}
            <Link
              href='/terms'
              className='text-blue-primary font-medium hover:text-blue-hover transition'
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href='/privacy'
              className='text-blue-primary font-medium hover:text-blue-hover transition'
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        {/* Submit */}
        <button
          type='submit'
          className='w-full h-11 rounded-lg bg-blue-deep text-white text-sm font-semibold hover:bg-blue-hover transition shadow-sm mt-2'
        >
          Create Account
        </button>
      </form>

      {/* Sign In */}
      <p className='text-sm text-center text-muted-foreground mt-7'>
        Already have an account?{" "}
        <Link
          href='/sign-in'
          className='font-semibold text-blue-primary hover:text-blue-hover transition'
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
