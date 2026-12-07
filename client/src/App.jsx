
import { useState } from "react";
import { Routes, Route, Link } from "react-router";
import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Education from "./pages/Education";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import ApiDashboard from "./pages/ApiDashboard";
import Account from "./pages/Account";

export default function App() {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(
        sessionStorage.getItem("portfolioSession") || "null"
      );
    } catch {
      return null;
    }
  });

  function login(result) {
    setSession(result);

    sessionStorage.setItem(
      "portfolioSession",
      JSON.stringify(result)
    );
  }

  async function logout() {
    try {
      await fetch("/api/auth/signout");
    } finally {
      setSession(null);
      sessionStorage.removeItem("portfolioSession");
    }
  }

  return (
    <div className="app">
      <Navbar />

      <div className="a3-authbar">
        {session ? (
          <>
            <span>
              Signed in: {session.user.name} ({session.user.role})
            </span>

            <button onClick={logout}>
              Sign Out
            </button>
          </>
        ) : (
          <Link to="/account">
            Sign In / Sign Up
          </Link>
        )}
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/education" element={<Education />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/account"
          element={<Account onLogin={login} />}
        />

        <Route
          path="/api-dashboard"
          element={<ApiDashboard session={session} />}
        />
      </Routes>

      <Footer />
    </div>
  );
}
