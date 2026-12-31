import { Link } from "react-router-dom";
import {
  GraduationCap,
  BookOpen,
  Users,
  CalendarDays,
  Search,
  Bot,
  FileText,
  Trophy,
  Clock3,
  ArrowLeft,
  Bell,
  UserRound,
  Plus,
} from "lucide-react";

import "./Dashboard.css";

function Dashboard() {
  const stats = [
    {
      title: "المساهمات",
      value: "12",
      note: "مساهمة تعليمية",
      icon: <FileText size={22} />,
      color: "blue",
    },
    {
      title: "المجموعات الدراسية",
      value: "4",
      note: "مجموعات نشطة",
      icon: <Users size={22} />,
      color: "green",
    },
    {
      title: "الفعاليات",
      value: "3",
      note: "فعاليات قادمة",
      icon: <CalendarDays size={22} />,
      color: "orange",
    },
    {
      title: "الإنجازات",
      value: "8",
      note: "إنجازات مكتسبة",
      icon: <Trophy size={22} />,
      color: "purple",
    },
  ];

  const contributions = [
    {
      title: "ملخص مادة هياكل البيانات",
      category: "ملخصات دراسية",
      author: "سارة أحمد",
      time: "منذ ساعتين",
    },
    {
      title: "أسئلة مراجعة في البرمجة",
      category: "أسئلة وامتحانات",
      author: "محمد خالد",
      time: "منذ 5 ساعات",
    },
    {
      title: "مصادر تعلم تطوير الويب",
      category: "مصادر تعليمية",
      author: "ليان محمود",
      time: "أمس",
    },
  ];

  const events = [
    
   
  ];

  return (
    <main className="cm-dashboard" dir="rtl">
      {/* Navbar */}
      
{/* Navbar */}
<header className="cm-navbar">
  <div className="cm-navbar-inner">

    <Link to="/dashboard" className="cm-brand">
      <div className="cm-brand-logo">
        <span>C</span>
        <span>M</span>
      </div>
      <span>CampusMate</span>
    </Link>

    <nav className="cm-nav-links">
      <Link to="/dashboard" className="cm-nav-active">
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

    <div className="cm-navbar-actions">

      <Link
        to="/notifications"
        className="cm-icon-button"
        aria-label="الإشعارات"
      >
        <Bell size={20} />
        <span className="cm-notification-dot"></span>
      </Link>

      <Link to="/profile" className="cm-user-menu">
        <div className="cm-user-avatar">
          <UserRound size={19} />
        </div>
        <span>أحمد</span>
      </Link>

    </div>
  </div>
</header>


      {/* Main Content */}
      <div className="cm-dashboard-container">
        {/* Welcome Banner */}
        <section className="cm-welcome-banner">
          <div className="cm-welcome-content">
            <span className="cm-welcome-label">
              <GraduationCap size={17} />
              مساحتك التعليمية
            </span>

            <h1>أهلاً بك، أحمد!</h1>

            <p>
              كل ما تحتاجه لرحلتك الدراسية في مكان واحد.
              تعلّم، شارك، وتعاون مع مجتمعك الأكاديمي.
            </p>

            <div className="cm-search-box">
              <Search size={20} />

              <input
                type="text"
                placeholder="ابحث عن ملخصات، مجموعات، فعاليات..."
              />

              <button type="button">بحث</button>
            </div>

            <a href="/assistant" className="cm-ai-button">
              <Bot size={19} />
              اذهب للمساعد الذكي
              <ArrowLeft size={17} />
            </a>
          </div>

          <div className="cm-banner-decoration">
            <div className="cm-decoration-circle cm-circle-one"></div>
            <div className="cm-decoration-circle cm-circle-two"></div>
            <div className="cm-decoration-icon">
              <GraduationCap size={86} strokeWidth={1.2} />
            </div>
          </div>
        </section>

        {/* My Space */}
        <section className="cm-my-space">
          <div className="cm-section-heading">
            <div>
              <h2>مساحتي</h2>
              <p>نظرة عامة على نشاطك الأكاديمي</p>
            </div>

            <a href="/profile">
              عرض الملف الشخصي
              <ArrowLeft size={16} />
            </a>
          </div>

          <div className="cm-stats-grid">
            {stats.map((item, index) => (
              <article className="cm-stat-card" key={index}>
                <div className={`cm-stat-icon ${item.color}`}>
                  {item.icon}
                </div>

                <div className="cm-stat-info">
                  <span>{item.title}</span>
                  <strong>{item.value}</strong>
                  <small>{item.note}</small>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom Sections */}
        <div className="cm-dashboard-columns">
          {/* Contributions */}
          <section className="cm-content-panel">
            <div className="cm-panel-heading">
              <div>
                <h2>أحدث المساهمات الثقافية</h2>
                <p>آخر ما شاركه الطلاب في المجتمع</p>
              </div>

              <a href="/contributions">
                عرض الكل
                <ArrowLeft size={15} />
              </a>
            </div>

            <div className="cm-contributions-list">
              {contributions.map((item, index) => (
                <article className="cm-contribution-item" key={index}>
                  <div className="cm-contribution-icon">
                    <BookOpen size={21} />
                  </div>

                  <div className="cm-contribution-info">
                    <h3>{item.title}</h3>
                    <span>{item.category}</span>

                    <div className="cm-item-meta">
                      <span>{item.author}</span>
                      <span>•</span>
                      <span>{item.time}</span>
                    </div>
                  </div>

                  <button
                    className="cm-item-arrow"
                    aria-label="عرض المساهمة"
                  >
                    <ArrowLeft size={18} />
                  </button>
                </article>
              ))}
            </div>

            <a href="/contributions" className="cm-panel-footer">
              <Plus size={17} />
              استكشف المزيد من المساهمات
            </a>
          </section>

          {/* Events */}
          <section className="cm-content-panel">
            <div className="cm-panel-heading">
              <div>
                <h2>الفعاليات والورشات القادمة</h2>
                <p>لا تفوّت الأنشطة القادمة</p>
              </div>

              <a href="/events">
                عرض الكل
                <ArrowLeft size={15} />
              </a>
            </div>

            <div className="cm-events-list">
              {events.map((event, index) => (
                <article className="cm-event-item" key={index}>
                  <div className="cm-event-date">
                    <CalendarDays size={21} />
                  </div>

                  <div className="cm-event-info">
                    <h3>{event.title}</h3>
                    <span className="cm-event-type">{event.type}</span>

                    <div className="cm-item-meta">
                      <span>{event.date}</span>
                      <span>•</span>
                      <span>
                        <Clock3 size={13} />
                        {event.time}
                      </span>
                    </div>
                  </div>

                  <button
                    className="cm-item-arrow"
                    aria-label="عرض الفعالية"
                  >
                    <ArrowLeft size={18} />
                  </button>
                </article>
              ))}
            </div>

            <a href="/events" className="cm-panel-footer">
              <Plus size={17} />
              اكتشف جميع الفعاليات
            </a>
          </section>
        </div>

        {/* Footer */}
        <footer className="cm-dashboard-footer">
          © 2026 CampusMate - جميع الحقوق محفوظة
        </footer>
      </div>
    </main>
  );
}

export default Dashboard;