export interface SignInPayload {
  email: string;
  password: string;
}

export interface SignInResult {
  ok: boolean;
  email: string;
  message: string;
}

// TODO(backend): Replace stub with real auth endpoint POST /api/auth/signin
export const authService = {
  async signIn(payload: SignInPayload): Promise<SignInResult> {
    if (!payload.email.trim() || !payload.password.trim()) {
      return Promise.resolve({
        ok: false,
        email: payload.email,
        message: 'Enter both your email address and password.',
      });
    }
    return Promise.resolve({
      ok: true,
      email: payload.email.trim(),
      message: 'Signed in (UI preview only). Your account will connect when backend auth is live.',
    });
  },
};
