import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase.js";
import "./LoginPage.css";

function LoginPage() {
  const login = async () => {
    await signInWithPopup(auth, new GoogleAuthProvider());
  };

  return (
    <div className="login-page">
      <div className="login-content">
        <svg className="login-icon" viewBox="0 0 210 180" aria-hidden="true">
          <rect x="10" y="10" width="160" height="160" rx="34" fill="#2f3b52" />
          <rect x="28" y="28" width="120" height="40" rx="10" fill="#eeeeee" />
          <text x="138" y="60" textAnchor="end" fontSize="32" fontWeight="700" fill="#3b4a66">0</text>
          <rect x="28" y="82" width="38" height="38" rx="12" fill="#4a5873" />
          <rect x="72" y="82" width="38" height="38" rx="12" fill="#4a5873" />
          <rect x="28" y="126" width="38" height="38" rx="12" fill="#4a5873" />
          <rect x="72" y="126" width="38" height="38" rx="12" fill="#4a5873" />
          <rect x="118" y="82" width="34" height="82" rx="12" fill="#f5a623" />
          <g stroke="white" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M47 93v16M39 101h16" />
            <path d="M83 101h16" />
            <path d="M40 138l14 14M54 138l-14 14" />
            <path d="M83 145h16" />
            <path d="M127 117h16M127 129h16" />
          </g>
          <circle cx="91" cy="138" r="2.5" fill="white" />
          <circle cx="91" cy="152" r="2.5" fill="white" />
          <g stroke="#ffb02e" strokeWidth="5" strokeLinecap="round">
            <path d="M176 14l-3 11" />
            <path d="M190 24l-9 7" />
            <path d="M194 40l-12 1" />
          </g>
        </svg>

        <h1 className="login-title">電卓アプリ</h1>

        <button className="login-button" onClick={login}>
          <svg className="login-google" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
          </svg>
          <span>Googleでログイン</span>
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
