
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  UserRound,
  Search,
  CalendarDays,
  MapPin,
  Clock,
  Users,
  Plus,
  Code2,
  Palette,
  GraduationCap,
  ChevronDown,
  Check,
  CalendarCheck,
} from "lucide-react";

import "./Dashboard.css";
import "./Events.css";

const initialEvents = [
  {
    id: 1,
    title: "ورشة عمل: أساسيات تصميم UI/UX باستخدام Figma",
    category: "ورش عمل",
    date: "28 ديسمبر 2026",
    time: "10:00 صباحاً",
    location: "جامعة النجاح الوطنية",
    attendees: 35,
    capacity: 50,
    description:
      "تعلم أساسيات تصميم واجهات المستخدم وتجربة المستخدم باستخدام Figma.",
    icon: "design",
    color: "mint",
    status: "قريباً",
  },
  {
    id: 2,
    title: "لقاء نادي البرمجة الأسبوعي",
    category: "لقاءات",
    date: "30 ديسمبر 2026",
    time: "12:00 ظهراً",
    location: "عبر Zoom",
    attendees: 24,
    capacity: 40,
    description:
      "لقاء أسبوعي لمناقشة مواضيع البرمجة وتبادل الخبرات بين الطلاب.",
    icon: "code",
    color: "blue",
    status: "قريباً",
  },
  {
    id: 3,
    title: "يوم الإرشاد الأكاديمي للتخصصات الهندسية",
    category: "أنشطة جامعية",
    date: "3 يناير 2027",
    time: "11:00 صباحاً",
    location: "الحرم الجامعي",
    attendees: 60,
    capacity: 100,
    description:
      "فرصة للتعرف على التخصصات الهندسية والمسارات الأكاديمية المختلفة.",
    icon: "university",
    color: "orange",
    status: "قريباً",
  },
  {
    id: 4,
    title: "مسابقة تطوير التطبيقات الطلابية",
    category: "مسابقات",
    date: "8 يناير 2027",
    time: "9:00 صباحاً",
    location: "كلية تكنولوجيا المعلومات",
    attendees: 42,
    capacity: 60,
    description:
      "شارك بفكرتك وطور تطبيقاً يعالج مشكلة واقعية في المجتمع.",
    icon: "code",
    color: "blue",
    status: "قريباً",
  },
  {
    id: 5,
    title: "ورشة مهارات العرض والتقديم",
    category: "ورش عمل",
    date: "12 يناير 2027",
    time: "1:00 ظهراً",
    location: "قاعة المؤتمرات",
    attendees: 20,
    capacity: 35,
    description:
      "تعلم كيفية إعداد العروض التقديمية والتحدث أمام الجمهور.",
    icon: "design",
    color: "mint",
    status: "قريباً",
  },
  {
    id: 6,
    title: "ملتقى المشاريع الجامعية",
    category: "أنشطة جامعية",
    date: "15 يناير 2027",
    time: "10:00 صباحاً",
    location: "المركز الثقافي",
    attendees: 75,
    capacity: 120,
    description:
      "استعرض مشاريع الطلاب وتعرف على أفكار وتجارب جديدة.",
    icon: "university",
    color: "orange",
    status: "قريباً",
  },
];

function EventIllustration({ type }) {
  return (
    <div className={`cm-event-illustration ${type}`}>
      {type === "design" && (
        <>
          <div className="cm-event-illustration-circle"></div>
          <Palette size={57} strokeWidth={1.4} />
          <span className="cm-event-decoration-one">✦</span>
          <span className="cm-event-decoration-two">+</span>
        </>
      )}

      {type === "code" && (
        <>
          <div className="cm-event-illustration-circle"></div>
          <div className="cm-event-code-window">
            <Code2 size={49} strokeWidth={1.5} />
          </div>
          <span className="cm-event-decoration-one">✓</span>
          <span className="cm-event-decoration-two">+</span>
        </>
      )}

      {type === "university" && (
        <>
          <div className="cm-event-illustration-circle"></div>
          <GraduationCap size={62} strokeWidth={1.4} />
          <span className="cm-event-decoration-one">✦</span>
          <span className="cm-event-decoration-two">+</span>
        </>
      )}
    </div>
  );
}

function Events() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("الكل");
  const [activeTab, setActiveTab] = useState("all");
  const [registered, setRegistered] = useState([]);

  const filteredEvents = useMemo(() => {
    return initialEvents.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.location.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "الكل" || event.category === category;

      const matchesTab =
        activeTab === "all" ||
        registered.includes(event.id);

      return matchesSearch && matchesCategory && matchesTab;
    });
  }, [search, category, activeTab, registered]);

  const handleRegister = (id) => {
    setRegistered((previous) =>
      previous.includes(id)
        ? previous.filter((eventId) => eventId !== id)
        : [...previous, id]
    );
  };

  return (
    <main className="cm-dashboard cm-events-page" dir="rtl">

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
            <Link to="/dashboard">الرئيسية</Link>
            <Link to="/materials">المساقات</Link>
            <Link to="/contributions">المساهمات</Link>
            <Link to="/groups">المجموعات الدراسية</Link>
            <Link to="/events" className="cm-nav-active">
              الفعاليات
            </Link>
          </nav>

          <div className="cm-navbar-actions">
            <button
              className="cm-icon-button"
              type="button"
              aria-label="الإشعارات"
            >
              <Bell size={20} />
              <span className="cm-notification-dot"></span>
            </button>

            <Link to="/profile" className="cm-user-menu">
              <div className="cm-user-avatar">
                <UserRound size={19} />
              </div>
              <span>أحمد</span>
            </Link>
          </div>

        </div>
      </header>

      {/* Content */}
      <div className="cm-events-container">

        {/* Hero */}
        <section className="cm-events-hero">

          <div className="cm-events-hero-content">
            <span className="cm-events-eyebrow">
              <CalendarDays size={12} />
              مساحة الأنشطة الجامعية
            </span>

            <h1>الفعاليات والأنشطة الجامعية</h1>

            <p>
              اكتشف الفعاليات والورش والأنشطة التي تنمي مهاراتك
              وتفتح لك فرصاً جديدة للتعلم والتواصل.
            </p>
          </div>

          <div className="cm-events-hero-icon">
            <CalendarDays size={68} strokeWidth={1.3} />
            <span>✦</span>
          </div>

          <button
            type="button"
            className="cm-events-create-button"
            onClick={() =>
              alert("سيتم تفعيل إنشاء الفعاليات عند ربط Backend.")
            }
          >
            <Plus size={15} />
            اقتراح فعالية
          </button>

        </section>

        {/* Search and Filters */}
        <section className="cm-events-filters">

          <div className="cm-events-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="ابحث عن فعالية أو نشاط جامعي..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="cm-events-select">
            <CalendarDays size={15} />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="الكل">كل التصنيفات</option>
              <option value="ورش عمل">ورش عمل</option>
              <option value="لقاءات">لقاءات</option>
              <option value="أنشطة جامعية">أنشطة جامعية</option>
              <option value="مسابقات">مسابقات</option>
            </select>

            <ChevronDown size={13} />
          </div>

          <div className="cm-events-select">
            <Users size={15} />

            <select defaultValue="الكل">
              <option value="الكل">كل الفعاليات</option>
              <option value="حضوري">حضوري</option>
              <option value="عن بعد">عن بعد</option>
            </select>

            <ChevronDown size={13} />
          </div>

        </section>

        {/* Tabs */}
        <section className="cm-events-tabs">

          <button
            type="button"
            className={activeTab === "all" ? "active" : ""}
            onClick={() => setActiveTab("all")}
          >
            الفعاليات القادمة
          </button>

          <button
            type="button"
            className={activeTab === "registered" ? "active" : ""}
            onClick={() => setActiveTab("registered")}
          >
            الفعاليات المسجل بها
            <span>{registered.length}</span>
          </button>

        </section>

        {/* Events */}
        <section className="cm-events-list">

          <div className="cm-events-heading">
            <div>
              <h2>
                {activeTab === "all"
                  ? "الفعاليات القادمة"
                  : "الفعاليات المسجل بها"}
              </h2>

              <p>اختر الفعالية التي تناسب اهتماماتك</p>
            </div>

            <span>{filteredEvents.length} فعالية</span>
          </div>

          {filteredEvents.length > 0 ? (
            <div className="cm-events-grid">

              {filteredEvents.map((event) => (
                <article className="cm-event-card" key={event.id}>

                  {/* Illustration */}
                  <div className={`cm-event-image ${event.color}`}>
                    <EventIllustration type={event.icon} />

                    <span className="cm-event-status">
                      {event.status}
                    </span>

                    <span className="cm-event-type">
                      {event.category}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="cm-event-content">

                    <h3>{event.title}</h3>

                    <p className="cm-event-description">
                      {event.description}
                    </p>

                    <div className="cm-event-meta">
                      <span>
                        <CalendarDays size={14} />
                        {event.date}
                      </span>

                      <span>
                        <Clock size={14} />
                        {event.time}
                      </span>

                      <span>
                        <MapPin size={14} />
                        {event.location}
                      </span>

                      <span>
                        <Users size={14} />
                        {event.attendees} مشارك
                      </span>
                    </div>

                    <div className="cm-event-card-footer">

                      <span className="cm-event-capacity">
                        المقاعد: {event.attendees}/{event.capacity}
                      </span>

                      <button
                        type="button"
                        className={
                          registered.includes(event.id)
                            ? "cm-event-register registered"
                            : "cm-event-register"
                        }
                        onClick={() => handleRegister(event.id)}
                      >
                        {registered.includes(event.id) ? (
                          <>
                            <Check size={14} />
                            مسجل
                          </>
                        ) : (
                          <>
                            <CalendarCheck size={14} />
                            عرض التفاصيل والتسجيل
                          </>
                        )}
                      </button>

                    </div>

                  </div>

                </article>
              ))}

            </div>
          ) : (
            <div className="cm-events-empty">
              <CalendarDays size={35} />
              <h3>لا توجد فعاليات حالياً</h3>
              <p>
                لم نعثر على فعاليات مطابقة. جرب تغيير البحث أو التصنيف.
              </p>
            </div>
          )}

        </section>

        <footer className="cm-events-footer">
          © 2026 CampusMate - جميع الحقوق محفوظة
        </footer>

      </div>
    </main>
  );
}

export default Events;
