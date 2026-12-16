import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, LogOut, Mail, MapPin, Phone, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import StoreInfo from './StoreInfo';

function Field({ name, label, icon: Icon, type = 'text', error, hint, ...props }) {
  const [visible, setVisible] = useState(false);
  const secret = type === 'password';
  const id = 'account-' + name;
  return (
    <div>
      <label htmlFor={id} className="block mb-1.5 text-sm font-semibold text-slate-200">{label}</label>
      <div className={`flex items-center rounded-xl border bg-slate-950 focus-within:ring-2 focus-within:ring-blue-500 ${error ? 'border-red-400' : 'border-slate-700'}`}>
        <Icon className="ml-3.5 shrink-0 text-slate-400" size={18} aria-hidden="true" />
        <input id={id} name={name} type={secret && visible ? 'text' : type}
          aria-invalid={!!error} aria-describedby={error || hint ? id + '-note' : undefined}
          className="min-w-0 flex-1 bg-transparent p-3 text-base text-white placeholder:text-slate-500 outline-none"
          {...props} />
        {secret && (
          <button type="button" onClick={() => setVisible(!visible)}
            aria-label={(visible ? 'Hide ' : 'Show ') + label.toLowerCase()}
            className="p-3 text-slate-400 hover:text-white">
            {visible ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>
      {(error || hint) && <p id={id + '-note'} className={`mt-1 text-xs ${error ? 'text-red-300' : 'text-slate-400'}`}>{error || hint}</p>}
    </div>
  );
}

function AccountForm({ signup, busy, setBusy }) {
  const { loginCustomer, signupCustomer } = useStore();
  const [errors, setErrors] = useState({});

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = key => String(data.get(key) || '').trim();
    const identity = value('identity');
    const password = data.get('password');
    const issues = {};
    if (signup) {
      if (!value('name')) issues.name = 'Enter your full name.';
      if (!/^(?:0|\+?234)[789]\d{9}$/.test(value('phone').replace(/[ ()-]/g, ''))) {
        issues.phone = 'Enter a Nigerian mobile number, such as 0803 123 4567.';
      }
      if (!form.elements.email.validity.valid) issues.email = 'Enter a valid email address or leave this blank.';
      if (password.length < 8) issues.password = 'Choose at least 8 characters.';
      if (password !== data.get('confirm')) issues.confirm = 'The passwords do not match.';
      if (!data.has('terms')) issues.terms = 'Agree to the terms to create your account.';
    } else {
      if (!value('identity')) issues.identity = 'Enter your email or phone number.';
      if (!password) issues.password = 'Enter your password.';
    }
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      form.elements.namedItem(first).focus();
      return;
    }

    setBusy(true);
    try {
      const phone = value('phone').replace(/[ ()-]/g, '');
      const result = signup
        ? await signupCustomer({
            name: value('name'), phone, password,
            email: value('email') || phone + '@sajfarm.com'
          })
        : await loginCustomer(identity.includes('@') ? identity : identity.replace(/[ ()-]/g, ''), password);
      if (result?.error) {
        setErrors({ form: signup ? result.error : 'Check your email or phone number and password, then try again.' });
      }
    } catch {
      setErrors({ form: 'We couldn’t complete your request. Please try again.' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form noValidate onSubmit={submit} aria-busy={busy} className="space-y-4"
      onInput={event => {
        const key = event.target.name;
        setErrors(previous => ({ ...previous, [key]: undefined, form: undefined }));
      }}>
      {signup ? (
        <>
          <Field name="name" label="Full name" autoComplete="name" icon={User} placeholder="Your full name" required error={errors.name} />
          <Field name="phone" label="Phone number" type="tel" autoComplete="tel" icon={Phone} placeholder="0803 123 4567" required error={errors.phone} />
          <Field name="email" label="Email (optional)" type="email" autoComplete="email" icon={Mail} placeholder="you@example.com" error={errors.email} />
        </>
      ) : (
        <Field name="identity" label="Email or phone number" autoComplete="username" autoCapitalize="none" spellCheck={false}
          icon={User} placeholder="Email or mobile number" required error={errors.identity} />
      )}
      <Field name="password" type="password" label="Password" icon={Lock} required
        autoComplete={signup ? 'new-password' : 'current-password'} error={errors.password}
        hint={signup ? 'Use at least 8 characters.' : null}
        placeholder={signup ? 'Create a password' : 'Enter your password'} />
      {signup ? (
        <>
          <Field name="confirm" type="password" label="Confirm password" icon={Lock} required
            autoComplete="new-password" error={errors.confirm} placeholder="Repeat your password" />
          <div className="text-sm leading-6 text-slate-300">
            <input id="account-terms" type="checkbox" name="terms" required className="mr-2 h-4 w-4 align-middle accent-blue-600"
              aria-invalid={!!errors.terms} aria-describedby={errors.terms ? 'terms-note' : undefined} />
            <label htmlFor="account-terms">I agree to the terms and conditions.</label>
            <div className="text-blue-300"><StoreInfo topic="terms" /> · <StoreInfo topic="privacy" /></div>
            {errors.terms && <p id="terms-note" className="text-xs text-red-300">{errors.terms}</p>}
          </div>
        </>
      ) : (
        <div className="flex justify-between text-sm text-blue-300">
          <StoreInfo topic="privacy" />
          <a href="https://wa.me/2348037253276?text=I%20need%20help%20signing%20in" target="_blank" rel="noopener noreferrer" className="hover:underline">Get sign-in help</a>
        </div>
      )}
      {errors.form && <p role="alert" className="text-sm text-red-300">{errors.form}</p>}
      <button disabled={busy} type="submit" className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 font-bold disabled:opacity-60">
        {busy ? 'Please wait…' : signup ? 'Create account' : 'Sign in'} <ArrowRight size={18} />
      </button>
    </form>
  );
}

export default function CustomerAuthModal() {
  const { isAuthModalOpen } = useStore();
  return isAuthModalOpen ? <AccountDialog /> : null;
}

function AccountDialog() {
  const { currentUser, setIsAuthModalOpen, authMode, setAuthMode } = useStore();
  const [busy, setBusy] = useState(false);
  const ref = useRef(null);
  const signup = authMode === 'signup';
  const close = () => setIsAuthModalOpen(false);

  useEffect(() => {
    const dialog = ref.current;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog ref={ref} aria-labelledby="account-title" onCancel={event => { if (event.target === event.currentTarget) close(); }}
      onClick={event => { if (event.target === ref.current) close(); }}
      className="m-auto w-[94vw] max-w-md max-h-[92dvh] overscroll-contain rounded-3xl border border-slate-700 bg-slate-900 text-white shadow-2xl backdrop:bg-slate-950/80 backdrop:backdrop-blur-sm">
      <div className="p-5 sm:p-8">
        <div className="flex items-center justify-between mb-5">
          <span className="text-xl font-black tracking-tight">SAJ<span className="text-red-500">Farm</span></span>
          <button type="button" onClick={close} aria-label="Close account" className="p-2 rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700"><X size={20} /></button>
        </div>
        <h2 id="account-title" className="text-3xl font-bold tracking-tight mb-2">
          {currentUser ? 'My account' : signup ? 'Create your account' : 'Welcome back'}
        </h2>
        {currentUser ? <Profile /> : (
          <>
            <p className="text-sm text-slate-300">{signup ? 'Add delivery details later at checkout.' : 'Sign in to view your orders and delivery details.'}</p>
            <div className="grid grid-cols-2 rounded-xl bg-slate-950 p-1 my-5">
              {['login', 'signup'].map(mode => (
                <button key={mode} type="button" aria-pressed={authMode === mode} disabled={busy}
                  onClick={() => setAuthMode(mode)}
                  className={`py-2.5 rounded-lg font-semibold text-sm ${authMode === mode ? 'bg-slate-800 text-blue-300 shadow' : 'text-slate-400 hover:text-white'}`}>
                  {mode === 'login' ? 'Sign in' : 'Sign up'}
                </button>
              ))}
            </div>
            <p className="mb-4 border-l-2 border-blue-500 pl-3 text-xs leading-5 text-slate-300">
              Test accounts only. Passwords are stored in this browser. Use a dummy password.
            </p>
            <AccountForm key={authMode} signup={signup} busy={busy} setBusy={setBusy} />
          </>
        )}
      </div>
    </dialog>
  );
}

function Profile() {
  const { currentUser, orders, logoutCustomer, setTrackingId, setCurrentView, setIsAuthModalOpen } = useStore();
  const userOrders = orders.filter(order => order.phone && order.phone.replace(/\s+/g, '') === currentUser.phone?.replace(/\s+/g, ''));
  return (
    <div className="mt-6 space-y-6">
      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-blue-600 flex items-center justify-center text-lg font-black text-white">
            {currentUser.name.charAt(0)}
          </div>
          <div>
            <div className="font-bold text-white text-base">{currentUser.name}</div>
            <div className="text-xs text-slate-400 break-all">{currentUser.phone}{currentUser.email && currentUser.email !== currentUser.phone + '@sajfarm.com' && ' · ' + currentUser.email}</div>
          </div>
        </div>
        <button
          onClick={logoutCustomer}
          className="p-2 rounded-xl bg-slate-900 hover:bg-red-950/40 text-slate-400 hover:text-red-400 border border-slate-800 transition-colors"
          aria-label="Sign out" title="Sign out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* Saved Address & Fallback */}
      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
        <div className="font-bold text-blue-400 flex items-center gap-1.5">
          <MapPin className="w-4 h-4" /> Default Delivery Address
        </div>
        {currentUser.address ? (
          <>
            <div className="text-slate-200">
              {currentUser.address}
            </div>
            {currentUser.mandatoryFallback && (
              <div className="p-2 rounded-xl bg-amber-950/30 border border-amber-800/40 text-amber-300">
                📍 <strong>Van Fallback Landmark:</strong> {currentUser.mandatoryFallback}
              </div>
            )}
          </>
        ) : (
          <div className="text-slate-400 italic">
            No delivery address saved yet. (You can type your address and fallback landmark when placing an order at checkout).
          </div>
        )}
      </div>

      {/* Orders History */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
          <span>Recent Poultry Orders</span>
          <span>{userOrders.length} Found</span>
        </div>

        {userOrders.length === 0 ? (
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center text-xs text-slate-500">
            No past orders found with this phone number.
          </div>
        ) : (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {userOrders.map((ord) => (
              <div
                key={ord.id}
                className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-mono font-bold text-blue-400">{ord.id}</div>
                  <div className="text-slate-400 text-[11px]">{ord.items[0]?.product}</div>
                </div>
                <button
                  onClick={() => {
                    setTrackingId(ord.id);
                    setCurrentView('track');
                    setIsAuthModalOpen(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] flex items-center gap-1"
                >
                  <span>Track</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={() => setIsAuthModalOpen(false)}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-blue-600 hover:from-red-500 hover:to-blue-500 text-white font-bold text-xs"
      >
        Continue Shopping
      </button>
    </div>
  );
}
