
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  LockKeyhole,
  GraduationCap,
  Bot,
  BookOpen,
  Sparkles,
  ArrowRight,
  CheckCircle
} from "lucide-react";

import "./ForgotPassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="forgot-page" dir="rtl">

      {/* Left Section */}
      <section className="forgot-welcome">
        <div className="forgot-content">

          <div className="forgot-badge">
            <Sparkles size={15} />
            <span>CampusMate</span>
          </div>

          <h1>
            نحن هنا لمساعدتك
            <br />
            في استعادة حسابك
          </h1>

          <p>
            لا تقلق، يمكنك استعادة الوصول إلى حسابك
            ومتابعة رحلتك التعليمية بسهولة.
          </p>

          <div className="forgot-feature">
            <GraduationCap size={23} />
            <div>
              <h3>رحلتك التعليمية مستمرة</h3>
              <p>جميع أدواتك التعليمية في مكان واحد.</p>
            </div>
          </div>

          <div className="forgot-feature">
            <Bot size={23} />
            <div>
              <h3>مساعدك الذكي</h3>
              <p>نحن هنا لدعم تجربتك التعليمية.</p>
            </div>
          </div>

          <div className="forgot-feature">
            <BookOpen size={23} />
            <div>
              <h3>تعلم وتواصل</h3>
              <p>ابقَ على اتصال بمجموعتك الدراسية.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Right Section */}
      <section className="forgot-form-section">

        <div className="forgot-container">

          <div className="forgot-logo">
            <div className="forgot-logo-icon">
              <span>C</span>
              <span>M</span>
            </div>
            <h3>CampusMate</h3>
          </div>

          {!submitted ? (
            <>
              <div className="forgot-icon">
                <LockKeyhole size={30} />
              </div>

              <h2>نسيت كلمة المرور؟</h2>

              <p className="forgot-description">
                أدخل بريدك الإلكتروني الجامعي وسنساعدك
                على استعادة الوصول إلى حسابك.
              </p>

              <form onSubmit={handleSubmit}>

                <label htmlFor="reset-email">
                  البريد الإلكتروني
                </label>

                <div className="forgot-input">
                  <Mail size={18} />

                  <input
                    id="reset-email"
                    type="email"
                    placeholder="example@university.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <button type="submit">
                  إرسال رابط الاستعادة
                </button>

              </form>

            </>
          ) : (
            <div className="success-message">
              <CheckCircle size={45} />

              <h2>تم استلام طلبك</h2>

              <p>
                تم تجهيز طلب استعادة كلمة المرور للبريد:
                <strong>{email}</strong>
              </p>

              <p>
                هذه واجهة تجريبية؛ إرسال البريد الفعلي
                يحتاج إلى ربط النظام بالـ Backend.
              </p>
            </div>
          )}

          <Link to="/" className="back-login">
            <ArrowRight size={17} />
            العودة إلى تسجيل الدخول
          </Link>

        </div>

      </section>
    </main>
  );
}

export default ForgotPassword;
