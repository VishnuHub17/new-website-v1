import { useState, type FormEvent } from 'react';
import { authService } from '../services/authService';
import { PageMeta } from '../components/PageMeta';
import { Button } from '../components/Button';

export default function SignInPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    const result = await authService.signIn({ email, password });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.message);
      return;
    }
    setSuccessMsg(result.message);
  };

  return (
    <>
      <PageMeta
        title="Sign in | Pathwisse"
        description="Sign in to continue learning on Pathwisse."
      />

      <section className="max-w-[1180px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="max-w-[440px] mx-auto bg-white border border-[#E7E7E0] rounded-[24px] p-8 sm:p-10 shadow-[0_30px_60px_rgba(40,40,60,0.08)] text-center">
          <div className="inline-flex items-center gap-2.5 font-extrabold text-[19px] tracking-[-0.02em] text-[#17171A]">
            <span className="w-[30px] h-[30px] rounded-[9px] bg-violet text-white grid place-items-center text-[15px] font-extrabold">
              P
            </span>
            <span>Pathwisse</span>
          </div>

          <h1 className="mt-5 text-[28px] font-semibold tracking-[-0.03em] text-ink">
            {mode === 'signin' ? 'Welcome back' : 'Start free'}
          </h1>
          <p className="mt-1.5 text-[14.5px] text-[#5A5A66]">
            {mode === 'signin'
              ? 'Sign in to continue learning.'
              : 'Create your free account to open the first lessons.'}
          </p>

          {successMsg ? (
            <div className="mt-6 rounded-[14px] bg-[#E5F7EC] border border-[#BDE8CD] p-4 text-[14px] text-[#0F2A00]">
              <p className="font-semibold">{successMsg}</p>
              <button
                type="button"
                onClick={() => setSuccessMsg(null)}
                className="mt-3 text-[13px] font-semibold text-violet underline"
              >
                Back to form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-3 text-left" noValidate>
              <div>
                <label htmlFor="signin-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="signin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full h-12 rounded-[12px] border border-[#DADAD2] px-4 text-[15px] text-ink placeholder:text-[#9A9A90]"
                />
              </div>

              <div>
                <label htmlFor="signin-password" className="sr-only">
                  Password
                </label>
                <input
                  id="signin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full h-12 rounded-[12px] border border-[#DADAD2] px-4 text-[15px] text-ink placeholder:text-[#9A9A90]"
                />
              </div>

              {error && (
                <p role="alert" className="text-[13px] font-medium text-roadmap-red">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-2"
              >
                {submitting
                  ? 'Please wait...'
                  : mode === 'signin'
                  ? 'Sign in'
                  : 'Create free account'}
              </Button>
            </form>
          )}

          <p className="mt-5 text-[13.5px] text-[#5A5A66]">
            {mode === 'signin' ? (
              <>
                New here?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError(null);
                  }}
                  className="font-semibold text-violet hover:underline"
                >
                  Start free
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setError(null);
                  }}
                  className="font-semibold text-violet hover:underline"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>
      </section>
    </>
  );
}
