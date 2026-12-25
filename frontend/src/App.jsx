import Contributions from "./pages/Contributions";
import Events from "./pages/Events";
import GroupDetails from "./pages/GroupDetails";
import Groups from "./pages/Groups";
import Materials from "./pages/Materials";
import Profile from "./pages/Profile";
import Assistant from "./pages/Assistant";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import Notifications from "./pages/Notifications";
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import {
  GraduationCap,
  Bot,
  BookOpen,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

import Register from "./pages/Register";
import "./App.css";

// ==============================
// Login Page
// ==============================

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const features = [
    {
      icon: <GraduationCap size={22} />,
      title: "ملخصات وامتحانات شاملة",
      description: "كل المصادر التعليمية التي تحتاجها في مكان واحد",
    },
    {
      icon: <Bot size={22} />,
      title: "مساعدك الذكي (AI Chatbot)",
      description: "احصل على إجابات ذكية لأسئلتك الدراسية",
    },
    {
      icon: <BookOpen size={22} />,
      title: "مجموعات دراسية",
      description: "تواصل وتعاون مع زملائك في الدراسة",
    },
  ];

  const handleLogin = (event) => {
    event.preventDefault();

    console.log({
      email,
      password,
      rememberMe,
    });

    alert("واجهة تسجيل الدخول جاهزة! سنربطها بالـ Backend لاحقاً.");
  };

  return (
    <main className="login-page">

      {/* Left Welcome Section */}
      <section className="welcome-section">
        <div className="decoration decoration-one"></div>
        <div className="decoration decoration-two"></div>

        <div className="welcome-content">

          <div className="welcome-badge">
            <Sparkles size={14} />
            <span>مرحباً بك في CampusMate</span>
          </div>

          <h1>
            كل ما تحتاجه لرحلتك الدراسية
            <br />
            في مكان واحد
          </h1>

          <p className="welcome-description">
            من التعلم إلى التعاون، يوفر لك CampusMate
            الأدوات التي تحتاجها لتحقيق أهدافك الأكاديمية
            وتطوير مهاراتك.
          </p>

          <div className="features-list">
            {features.map((feature, index) => (
              <div className="feature-card" key={index}>
                <div className="feature-icon">
                  {feature.icon}
                </div>

                <div className="feature-info">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Right Login Section */}
      <section className="form-section" dir="rtl">

        <div className="login-container">

          <div className="brand">
            <div className="brand-logo">
              <span className="logo-c">C</span>
              <span className="logo-m">M</span>
              <span className="logo-dot"></span>
            </div>

            <h2>أهلاً بعودتك</h2>

            <p>
              سجل دخولك للوصول إلى مجموعتك الدراسية
              ومتابعة رحلتك التعليمية
            </p>
          </div>

          <form onSubmit={handleLogin}>

            {/* Email */}
            <div className="input-group">
              <label htmlFor="email">
                البريد الإلكتروني
              </label>

              <div className="input-wrapper">
                <Mail size={18} />

                <input
                  id="email"
                  type="email"
                  placeholder="example@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="input-group">
              <label htmlFor="password">
                كلمة المرور
              </label>

              <div className="input-wrapper">
                <LockKeyhole size={18} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="أدخل كلمة المرور"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="إظهار كلمة المرور"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Remember and Forgot Password */}
            <div className="form-options">

              <label className="remember-me">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(e.target.checked)
                  }
                />
                <span>تذكرني</span>
              </label>

              <Link to="/forgot-password">
               نسيت كلمة المرور؟
               </Link>

            </div>

            {/* Login Button */}
            <button type="submit" className="login-button">
              تسجيل الدخول
            </button>

          </form>

          <div className="register-link">
            ليس لديك حساب بعد؟
            <Link to="/register">إنشاء حساب جديد</Link>
          </div>

          <div className="footer-text">
            © 2026 CampusMate - جميع الحقوق محفوظة
          </div>

        </div>

      </section>

    </main>
  );
}

// ==============================
// Main App - Routing
// ==============================

function App() {
  return (
    <BrowserRouter>
    
<Routes>
  <Route path="/" element={<Login />} />

  {/* Authentication */}
  <Route path="/register" element={<Register />} />
  <Route path="/forgot-password" element={<ForgotPassword />} />

  {/* Main Pages */}
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/assistant" element={<Assistant />} />
  <Route path="/profile" element={<Profile />} />

  {/* Academic Pages */}
  <Route path="/materials" element={<Materials />} />
  <Route path="/contributions" element={<Contributions />} />

  {/* Groups */}
  <Route path="/groups" element={<Groups />} />
  <Route path="/groups/:id" element={<GroupDetails />} />

  {/* Activities */}
  <Route path="/events" element={<Events />} />
  <Route path="/notifications" element={<Notifications />} />
</Routes>

    </BrowserRouter>
  );
}

export default App;
