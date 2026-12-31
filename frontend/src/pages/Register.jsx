import React from "react";
import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
  return (
    <div className="auth-container" dir="rtl">

      {/* القسم الأيسر */}
      <section className="auth-info">
        <div className="info-content">
          <span className="info-badge">مرحباً بك في CampusMate</span>

          <h1>
            كل ما تحتاجه لرحلتك الدراسية
            <br />
            في مكان واحد
          </h1>

          <p>
            بيئة تعليمية تجمع الطلاب وتساعدهم على التعلم
            والتواصل واكتشاف الفرص الجامعية.
          </p>

          <div className="feature-card">
            <span>📚</span>
            <div>
              <h3>ملخصات وملفات دراسية</h3>
              <p>شارك واستفد من المحتوى الدراسي.</p>
            </div>
          </div>

          <div className="feature-card">
            <span>🤖</span>
            <div>
              <h3>مساعد ذكي (AI Chatbot)</h3>
              <p>احصل على المساعدة في رحلتك التعليمية.</p>
            </div>
          </div>

          <div className="feature-card">
            <span>👥</span>
            <div>
              <h3>مجموعات دراسية</h3>
              <p>تعاون مع زملائك وشارك المعرفة.</p>
            </div>
          </div>
        </div>
      </section>

      {/* القسم الأيمن */}
      <section className="auth-form-section">
        <div className="register-form">

          <div className="brand-logo">
            <span>CM</span>
            <small>CampusMate</small>
          </div>

          <h2>إنشاء حساب جديد</h2>
          <p className="form-subtitle">
            انضم إلى CampusMate وابدأ رحلتك الجامعية معنا
          </p>

          <form onSubmit={(e) => e.preventDefault()}>

            <label>الاسم الكامل</label>
            <input
              type="text"
              placeholder="أدخل اسمك الكامل"
              required
            />

            <label>البريد الإلكتروني الجامعي</label>
            <input
              type="email"
              placeholder="name@university.edu"
              required
            />

            <div className="form-row">
              <div>
                <label>الجامعة</label>
                <select required defaultValue="">
                  <option value="" disabled>اختر الجامعة</option>
                  <option>جامعة النجاح الوطنية</option>
                  <option>جامعة فلسطين التقنية خضوري</option>
                  <option>جامعة بيرزيت</option>
                  <option>جامعة القدس</option>
                  <option>أخرى</option>
                </select>
              </div>

              <div>
                <label>التخصص</label>
                <select required defaultValue="">
                  <option value="" disabled>اختر التخصص</option>
                  <option>تكنولوجيا المعلومات</option>
                  <option>هندسة الحاسوب</option>
                  <option>علوم الحاسوب</option>
                  <option>إدارة الأعمال</option>
                  <option>أخرى</option>
                </select>
              </div>
            </div>

            <label>الجنس</label>
            <div className="gender-options">
              <label>
                <input type="radio" name="gender" value="male" required />
                ذكر
              </label>
              <label>
                <input type="radio" name="gender" value="female" />
                أنثى
              </label>
            </div>

            <div className="form-row">
              <div>
                <label>كلمة المرور</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div>
                <label>تأكيد كلمة المرور</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button type="submit" className="register-btn">
              إنشاء الحساب
            </button>
          </form>

          <p className="login-link">
            لديك حساب بالفعل؟
            <Link to="/"> تسجيل الدخول</Link>
          </p>

        </div>
      </section>
    </div>
  );
}

export default Register;
