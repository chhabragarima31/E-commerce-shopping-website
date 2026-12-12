import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { demoHash, getUsers } from "../utils/helpers";
import HashLink from "./HashLink";

function AuthMsg({ id, msg }) {
  return (
    <div
      className={"auth-msg" + (msg.text ? " " + msg.type : "")}
      id={id}
      role="alert"
    >
      {msg.text}
    </div>
  );
}

/* DEMO ONLY: accounts live in localStorage in this browser. This is NOT secure
   and must be replaced by a real server-side login before production. */

export function Login() {
  const { login, takeAuthNotice } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState({ text: "", type: "" });

  // Message and prefilled email after a successful signup.
  useEffect(() => {
    const notice = takeAuthNotice();

    if (notice) {
      setEmail(notice.email);
      setMsg({ text: notice.text, type: "success" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = event => {
    event.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      setMsg({ text: "Please enter your email and password.", type: "error" });
      return;
    }

    const user = getUsers().find(item => item.email === cleanEmail);

    if (!user) {
      setMsg({ text: "No account found with this email. Please sign up first.", type: "error" });
      return;
    }

    if (user.pass !== demoHash(cleanEmail + ":" + password)) {
      setMsg({ text: "Incorrect password. Please try again.", type: "error" });
      return;
    }

    setEmail("");
    setPassword("");
    login(user);
  };

  return (
    <section className="auth-section" id="loginView">

      <div className="auth-card">

        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-sub">Log in to your LUMORA account ✨</p>

        <form id="loginForm" noValidate onSubmit={onSubmit}>

          <AuthMsg id="loginMsg" msg={msg} />

          <input
            type="email"
            id="loginEmail"
            placeholder="Email"
            autoComplete="email"
            value={email}
            onChange={event => setEmail(event.target.value)}
          />
          <input
            type="password"
            id="loginPassword"
            placeholder="Password"
            autoComplete="current-password"
            value={password}
            onChange={event => setPassword(event.target.value)}
          />

          <button type="submit" className="btn btn-primary btn-full">LOG IN</button>

        </form>

        <p className="auth-switch">New here? <HashLink href="#/signup">Create an account</HashLink></p>

      </div>

    </section>
  );
}


export function Signup() {
  const { navigate, setAuthNotice } = useApp();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState({ text: "", type: "" });

  const onSubmit = event => {
    event.preventDefault();

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    let error = "";

    if (cleanName.length < 2) {
      error = "Please enter your full name.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      error = "Please enter a valid email address.";
    } else if (password.length < 6 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      error = "Password must be at least 6 characters and include a letter and a number.";
    } else if (password !== confirm) {
      error = "Passwords do not match.";
    } else if (getUsers().some(user => user.email === cleanEmail)) {
      error = "An account with this email already exists. Try logging in instead.";
    }

    if (error) {
      setMsg({ text: error, type: "error" });
      return;
    }

    const users = getUsers();

    users.push({
      name: cleanName,
      email: cleanEmail,
      pass: demoHash(cleanEmail + ":" + password)
    });
    localStorage.setItem("lumora_users", JSON.stringify(users));

    setMsg({ text: "Account created! Taking you to login... 🎀", type: "success" });

    setTimeout(() => {
      setName("");
      setEmail("");
      setPassword("");
      setConfirm("");

      setAuthNotice({
        email: cleanEmail,
        text: "Account created! Log in with your new email and password 💖"
      });

      navigate("#/login");
    }, 1200);
  };

  return (
    <section className="auth-section" id="signupView">

      <div className="auth-card">

        <h2 className="auth-title">Join LUMORA</h2>
        <p className="auth-sub">Create your account and start styling 💖</p>

        <form id="signupForm" noValidate onSubmit={onSubmit}>

          <AuthMsg id="signupMsg" msg={msg} />

          <input
            type="text"
            id="signupName"
            placeholder="Full Name"
            autoComplete="name"
            value={name}
            onChange={event => setName(event.target.value)}
          />
          <input
            type="email"
            id="signupEmail"
            placeholder="Email"
            autoComplete="email"
            value={email}
            onChange={event => setEmail(event.target.value)}
          />
          <input
            type="password"
            id="signupPassword"
            placeholder="Password (min 6, letter + number)"
            autoComplete="new-password"
            value={password}
            onChange={event => setPassword(event.target.value)}
          />
          <input
            type="password"
            id="signupConfirm"
            placeholder="Confirm Password"
            autoComplete="new-password"
            value={confirm}
            onChange={event => setConfirm(event.target.value)}
          />

          <button type="submit" className="btn btn-primary btn-full">SIGN UP</button>

        </form>

        <p className="auth-switch">Already have an account? <HashLink href="#/login">Log in</HashLink></p>

      </div>

    </section>
  );
}
