import { useState } from 'react';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

async function request(path, options) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const result = await response.json().catch(() => null);

  if (!response.ok) {
    const detail = result?.detail;
    throw new Error(
      typeof detail === 'string' ? detail : 'Something went wrong. Please try again.',
    );
  }

  return result;
}

function BrandMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <path
          d="M16 3.5 27 8v7.1c0 6.4-4.3 11.4-11 13.4C9.3 26.5 5 21.5 5 15.1V8l11-4.5Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="m11.5 15.8 3 3 6.5-6.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function App() {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [token, setToken] = useState(() => localStorage.getItem('access_token'));

  const isRegister = mode === 'register';

  function changeMode(nextMode) {
    setMode(nextMode);
    setNotice(null);
    setPassword('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setNotice(null);
    setLoading(true);

    try {
      if (isRegister) {
        await request('/signup/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password }),
        });
        setNotice({ type: 'success', text: 'Account created. You can now sign in.' });
        setMode('login');
        setPassword('');
      } else {
        const formData = new URLSearchParams({ username, password });
        const result = await request('/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formData,
        });
        localStorage.setItem('access_token', result.access_token);
        setToken(result.access_token);
        setNotice({ type: 'success', text: 'You are signed in.' });
        setPassword('');
      }
    } catch (error) {
      setNotice({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  }

  function signOut() {
    localStorage.removeItem('access_token');
    setToken(null);
    setNotice({ type: 'success', text: 'You have signed out.' });
  }

  return (
    <main className="page-shell">
      <section className="auth-card" aria-label="Account access">
        <aside className="welcome-panel">
          <div className="brand">
            <BrandMark />
            <span>Northstar</span>
          </div>

          <div className="welcome-copy">
            <span className="eyebrow">YOUR SPACE, SECURED</span>
            <h1>Good things start with a simple sign in.</h1>
            <p>
              Pick up where you left off. Your account keeps everything right
              where you need it.
            </p>
          </div>

          <div className="panel-footer">
            <span className="status-dot" />
            Secure access to your account
          </div>
          <div className="decor decor-one" />
          <div className="decor decor-two" />
        </aside>

        <section className="form-panel">
          {token ? (
            <div className="signed-in">
              <div className="success-icon" aria-hidden="true">✓</div>
              <span className="eyebrow">ACCESS GRANTED</span>
              <h2>You’re signed in</h2>
              <p>Your access token has been saved in this browser.</p>
              <button className="button button-secondary" onClick={signOut}>
                Sign out
              </button>
            </div>
          ) : (
            <>
              <div className="mobile-brand">
                <BrandMark />
                <span>Northstar</span>
              </div>
              <div className="form-heading">
                <span className="eyebrow">{isRegister ? 'GET STARTED' : 'WELCOME BACK'}</span>
                <h2>{isRegister ? 'Create your account' : 'Sign in to your account'}</h2>
                <p>
                  {isRegister
                    ? 'A few details and you’re ready to go.'
                    : 'Enter your details below to continue.'}
                </p>
              </div>

              <div className="mode-switch" role="tablist" aria-label="Account action">
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isRegister}
                  className={!isRegister ? 'active' : ''}
                  onClick={() => changeMode('login')}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isRegister}
                  className={isRegister ? 'active' : ''}
                  onClick={() => changeMode('register')}
                >
                  Create account
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username</label>
                <div className="input-wrap">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M5 20c.5-3.5 3.1-5.5 7-5.5s6.5 2 7 5.5" />
                  </svg>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    placeholder="Your username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                  />
                </div>

                <div className="label-row">
                  <label htmlFor="password">Password</label>
                </div>
                <div className="input-wrap">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="5" y="10" width="14" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={isRegister ? 'new-password' : 'current-password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>

                {notice && (
                  <div className={`notice ${notice.type}`} role="status">
                    {notice.type === 'success' ? '✓' : '!'} {notice.text}
                  </div>
                )}

                <button className="button button-primary" type="submit" disabled={loading}>
                  {loading
                    ? 'Please wait…'
                    : isRegister
                      ? 'Create account'
                      : 'Sign in'}
                  {!loading && <span aria-hidden="true">→</span>}
                </button>
              </form>

              <p className="form-footnote">
                {isRegister ? 'Already have an account?' : 'New here?'}{' '}
                <button
                  type="button"
                  className="text-button"
                  onClick={() => changeMode(isRegister ? 'login' : 'register')}
                >
                  {isRegister ? 'Sign in' : 'Create an account'}
                </button>
              </p>
            </>
          )}
        </section>
      </section>
      <footer className="page-footer">© 2026 Northstar · Simple, secure access</footer>
    </main>
  );
}

export default App;
