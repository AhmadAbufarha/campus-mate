import { Link } from "react-router-dom";
import { useState } from "react";
import {
  UserRound,
  Bell,
  Home,
  BookOpen,
  Users,
  FileText,
  CalendarDays,
  GraduationCap,
  MessageCircle,
  MoreHorizontal,
  ArrowLeft,
  ChevronLeft,
} from "lucide-react";

import "./Profile.css";

const tabs = [
  { id: "contributions", label: "مساهماتي", icon: <BookOpen size={15} /> },
  { id: "groups", label: "مجموعاتي الدراسية", icon: <Users size={15} /> },
  { id: "posts", label: "منشوراتي", icon: <FileText size={15} /> },
];

const contributions = [
  {
    title: "هياكل البيانات",
    type: "ملخص دراسي",
    date: "منذ يومين",
    description: "ملخص شامل لمفاهيم هياكل البيانات الأساسية.",
  },
  {
    title: "قواعد البيانات",
    type: "ملخص دراسي",
    date: "منذ 3 أيام",
    description: "مراجعة لمفاهيم قواعد البيانات والاستعلامات.",
  },
  {
    title: "شبكات الحاسوب",
    type: "مصدر تعليمي",
    date: "منذ أسبوع",
    description: "مصادر وملاحظات مهمة لفهم شبكات الحاسوب.",
  },
  {
    title: "البرمجة بلغة Java",
    type: "ملخص دراسي",
    date: "منذ أسبوع",
    description: "أهم أساسيات البرمجة وحل المشكلات باستخدام Java.",
  },
  {
    title: "تطوير تطبيقات الويب",
    type: "مصدر تعليمي",
    date: "منذ أسبوعين",
    description: "مراجع تساعد على تعلم تطوير تطبيقات الويب.",
  },
  {
    title: "مبادئ البرمجة",
    type: "ملخص دراسي",
    date: "منذ أسبوعين",
    description: "مفاهيم أساسية وأمثلة عملية للمبتدئين.",
  },
];

const groups = [
  {
    id: 1,
    title: "مجموعة هياكل البيانات",
    members: 18,
    category: "مواد جامعية",
  },
  {
    id: 2,
    title: "مجموعة قواعد البيانات",
    members: 12,
    category: "مواد جامعية",
  },
  {
    id: 3,
    title: "مجموعة تحضير التخصص",
    members: 9,
    category: "مراجعة دراسية",
  },
];

const posts = [
  {
    title: "مجموعة هياكل البيانات",
    date: "منذ يومين",
    text: "ما رأيكم في أفضل طريقة لفهم Linked Lists؟",
    comments: 5,
  },
  {
    title: "مجموعة قواعد البيانات",
    date: "منذ 3 أيام",
    text: "هل يمكن لأحد مشاركة أمثلة على Normalization؟",
    comments: 8,
  },
  {
    title: "مجموعة تحضير التخصص",
    date: "منذ 5 أيام",
    text: "هل بدأتم مراجعة مواد الفصل القادم؟",
    comments: 3,
  },
  {
    title: "مجموعة هياكل البيانات",
    date: "منذ أسبوع",
    text: "شاركت بعض الملاحظات المهمة للمراجعة.",
    comments: 4,
  },
  {
    title: "مجموعة قواعد البيانات",
    date: "منذ أسبوع",
    text: "نقاش حول أهم أوامر SQL.",
    comments: 6,
  },
  {
    title: "مجموعة تحضير التخصص",
    date: "منذ أسبوعين",
    text: "ما المصادر التي تنصحون بها لتعلم البرمجة؟",
    comments: 2,
  },
];

function Profile() {
  const [activeTab, setActiveTab] = useState("contributions");

  const renderContent = () => {
    if (activeTab === "groups") {
      return (
        <div className="cm-profile-grid">
          {groups.map((group, index) => (
            <article className="cm-profile-group-card" key={index}>
              <div className="cm-profile-card-heading">
                <h3>{group.title}</h3>
                <span className="cm-profile-small-icon">
                  <Users size={16} />
                </span>
              </div>

              <div className="cm-profile-card-meta">
                <span>
                  <Users size={13} />
                  {group.members} عضو
                </span>
                <span>{group.category}</span>
              </div>

             <Link to="/groups" className="cm-profile-primary-button">
  عرض المجموعة
  <ArrowLeft size={14} />
</Link>
            </article>
          ))}
        </div>
      );
    }

    if (activeTab === "posts") {
      return (
        <div className="cm-profile-grid">
          {posts.map((post, index) => (
            <article className="cm-profile-post-card" key={index}>
              <div className="cm-profile-post-top">
                <span className="cm-profile-post-tag">{post.title}</span>
                <button type="button" aria-label="خيارات المنشور">
                  <MoreHorizontal size={19} />
                </button>
              </div>

              <span className="cm-profile-post-date">{post.date}</span>
              <p>{post.text}</p>

              <div className="cm-profile-post-footer">
                <span>
                  <MessageCircle size={13} />
                  {post.comments} تعليقات
                </span>
                <Link to="/groups">عرض في المجموعة</Link>
              </div>
            </article>
          ))}
        </div>
      );
    }

    return (
      <div className="cm-profile-grid">
        {contributions.map((item, index) => (
          <article className="cm-profile-contribution-card" key={index}>
            <div className="cm-profile-card-heading">
              <h3>{item.title}</h3>
              <span className="cm-profile-small-icon">
                <BookOpen size={16} />
              </span>
            </div>

            <div className="cm-profile-contribution-meta">
              <span>{item.type}</span>
              <span>•</span>
              <span>{item.date}</span>
            </div>

            <p>{item.description}</p>

            <Link to="/contributions" className="cm-profile-view-link">
  عرض المساهمة
  <ArrowLeft size={14} />
</Link>
          </article>
        ))}
      </div>
    );
  };

  const sectionTitle = {
    contributions: "مساهماتي الدراسية",
    groups: "المجموعات الدراسية",
    posts: "المنشورات",
  };

  return (
    <main className="cm-profile-page" dir="rtl">
      {/* Navbar */}
      {/* Navbar */}
<header className="cm-profile-navbar">
  <div className="cm-profile-navbar-inner">
    <Link to="/dashboard" className="cm-profile-brand">
      <div className="cm-profile-brand-logo">
        <span>C</span>
        <span>M</span>
      </div>
      <div>
        <strong>CampusMate</strong>
        <small>رفيقك الأكاديمي</small>
      </div>
    </Link>

    <nav className="cm-profile-nav-links">
      <Link to="/dashboard">
        الرئيسية
      </Link>

      <Link to="/materials">
        المساقات
      </Link>

      <Link to="/contributions">
        المساهمات
      </Link>

      <Link to="/groups">
        المجموعات الدراسية
      </Link>

      <Link to="/events">
        الفعاليات
      </Link>
    </nav>

    <div className="cm-profile-nav-user">
      <span>أحمد خالد</span>

      <Link to="/notifications" aria-label="الإشعارات">
        <Bell size={17} />
      </Link>

      <div className="cm-profile-mini-avatar">
        <UserRound size={17} />
      </div>
    </div>
  </div>
</header>

      {/* Page Content */}
      <div className="cm-profile-container">
        {/* User Information */}
        <section className="cm-profile-user-card">
          <div className="cm-profile-user-info">
            <div className="cm-profile-user-avatar">
              <UserRound size={31} />
            </div>

            <div className="cm-profile-user-details">
              <div className="cm-profile-name-row">
                <h1>أحمد خالد</h1>
                <span className="cm-profile-member-badge">طالب</span>
              </div>

              <div className="cm-profile-user-tags">
                <span>
                  <GraduationCap size={13} />
                  طالب جامعي
                </span>
                <span>علوم الحاسوب</span>
                <span>جامعة النجاح الوطنية</span>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="cm-profile-stats">
          <article className="cm-profile-stat-card">
            <div className="cm-profile-stat-icon contributions">
              <BookOpen size={19} />
            </div>
            <div>
              <strong>6</strong>
              <span>مساهمات مكتملة</span>
            </div>
          </article>

          <article className="cm-profile-stat-card">
            <div className="cm-profile-stat-icon groups">
              <Users size={19} />
            </div>
            <div>
              <strong>3</strong>
              <span>المجموعات الدراسية</span>
            </div>
          </article>

          <article className="cm-profile-stat-card">
            <div className="cm-profile-stat-icon posts">
              <FileText size={19} />
            </div>
            <div>
              <strong>14</strong>
              <span>منشور في المجموعات</span>
            </div>
          </article>
        </section>

        {/* Tabs */}
        <section className="cm-profile-tabs-section">
          <div className="cm-profile-tabs">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab.id}
                className={
                  activeTab === tab.id ? "cm-profile-tab active" : "cm-profile-tab"
                }
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="cm-profile-content-heading">
            <h2>{sectionTitle[activeTab]}</h2>
            <span>
              {activeTab === "groups"
                ? groups.length
                : activeTab === "posts"
                  ? posts.length
                  : contributions.length}{" "}
              عناصر
            </span>
          </div>

          {renderContent()}

          <div className="cm-profile-pagination">
            <button type="button" aria-label="السابق">
              <ChevronLeft size={15} />
            </button>
            <button type="button" className="selected">1</button>
            <button type="button">2</button>
            <button type="button">3</button>
            <button type="button" aria-label="التالي">
              <ChevronLeft size={15} />
            </button>
          </div>
        </section>

        <footer className="cm-profile-footer">
          © 2026 CampusMate - جميع الحقوق محفوظة
        </footer>
      </div>
    </main>
  );
}

export default Profile;