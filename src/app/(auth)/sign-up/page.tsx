
import Link from "next/link";

export default function SignUpPage() {
  return (

      <div>
        <p className="text-sm font-semibold text-indigo-600 mb-2">
          Get started ✨
        </p>

        <h1 className="text-3xl font-bold text-gray-900">
          Create an account
        </h1>

        <p className="text-sm text-gray-500 mt-2 mb-7">
          Start organizing your journey to Germany today.
        </p>

        <form className="space-y-4">

          {/* Full Name */}
          <div className="grid grid-cols-2 gap-3">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First name
              </label>

              <input
                type="text"
                placeholder="First name"
                required
                className="w-full h-11 px-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last name
              </label>

              <input
                type="text"
                placeholder="Last name"
                required
                className="w-full h-11 px-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full h-11 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Create a password"
              required
              className="w-full h-11 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

            <p className="text-xs text-gray-400 mt-2">
              Use at least 8 characters.
            </p>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm password
            </label>

            <input
              type="password"
              placeholder="Confirm your password"
              required
              className="w-full h-11 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Terms */}
          <div className="flex items-start gap-2 pt-1">
            <input
              id="terms"
              type="checkbox"
              required
              className="w-4 h-4 mt-0.5 accent-indigo-600"
            />

            <label htmlFor="terms" className="text-xs text-gray-500 leading-5">
              I agree to the{" "}
              <Link href="/terms" className="text-indigo-600 font-medium">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-indigo-600 font-medium">
                Privacy Policy
              </Link>.
            </label>
          </div>

          {/* Submit */}
          <button
            type="button"
            className="w-full h-11 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition shadow-sm mt-2"
          >
            Create Account
          </button>

        </form>

        <p className="text-sm text-center text-gray-500 mt-7">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Sign in
          </Link>
        </p>

      </div>

    
  );
}
