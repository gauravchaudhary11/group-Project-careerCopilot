import React from 'react';
import Brand from '../components/Brand.jsx';
export default function AuthPage({ themeToggle, mode, auth, setAuth, busy, error, onSubmit, onHome, onSwitch }) {
  return <div className="auth-page"><div className="auth-top"><button className="landing-secondary" onClick={onHome}>← Home</button>{themeToggle}</div><form className="auth-card" onSubmit={onSubmit}><Brand className="auth-brand" /><div className="eyebrow">YOUR CAREER, IN FOCUS</div><h1>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1><p>Sign in to keep your career preparation in one place.</p>
    {mode === 'register' && <label className="auth-field">Full name<input required value={auth.name} onChange={e => setAuth({ ...auth, name: e.target.value })} placeholder="Your name" /></label>}
    <label className="auth-field">Email<input required type="email" value={auth.email} onChange={e => setAuth({ ...auth, email: e.target.value })} placeholder="you@example.com" /></label>
    <label className="auth-field">Password<input required minLength="8" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} type="password" value={auth.password} onChange={e => setAuth({ ...auth, password: e.target.value })} placeholder="At least 8 characters" /></label>
    {error && <div className="inline-error">{error}</div>}<button className="primary auth-submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}</button>
    <div className="auth-switch">{mode === 'login' ? 'New to Career Copilot?' : 'Already have an account?'} <button type="button" onClick={onSwitch}>{mode === 'login' ? 'Create account' : 'Sign in'}</button></div>
  </form></div>;
}
