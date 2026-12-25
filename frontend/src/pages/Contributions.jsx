
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  UserRound,
  Search,
  BookOpen,
  FileText,
  Download,
  Eye,
  Plus,
  SlidersHorizontal,
  ArrowLeft,
} from "lucide-react";

import "./Dashboard.css";
import "./Contributions.css";

const contributions = [
  {
    id: 1,
    title: "هياكل البيانات",
    type: "ملخص دراسي",
    date: "22 ديسمبر 2026",
    description: "ملخص شامل لمفاهيم هياكل البيانات الأساسية مع أمثلة عملية.",
    author: "أحمد خالد",
    downloads: 24,
  },
  {
    id: 2,
    title: "قواعد البيانات",
    type: "ملخص دراسي",
    date: "20 ديسمبر 2026",
    description: "مراجعة لمفاهيم قواعد البيانات والاستعلامات وأوامر SQL.",
    author: "سارة محمد",
    downloads: 18,
  },
  {
    id: 3,
    title: "شبكات الحاسوب",
    type: "مصدر تعليمي",
    date: "18 ديسمبر 2026",
    description: "مصادر وملاحظات مهمة لفهم أساسيات شبكات الحاسوب.",
    author: "أحمد خالد",
    downloads: 31,
  },
  {
    id: 4,
    title: "البرمجة بلغة Java",
    type: "ملخص دراسي",
    date: "15 ديسمبر 2026",
    description: "أهم أساسيات البرمجة وحل المشكلات باستخدام Java.",
    author: "محمد علي",
    downloads: 16,
  },
  {
    id: 5,
    title: "تطوير تطبيقات الويب",
    type: "مصدر تعليمي",
    date: "12 ديسمبر 2026",
    description: "مراجع تساعد على تعلم HTML وCSS وJavaScript.",
    author: "أحمد خالد",
    downloads: 29,
  },
  {
    id: 6,
    title: "مبادئ البرمجة",
    type: "ملخص دراسي",
    date: "10 ديسمبر 2026",
    description: "مفاهيم أساسية وأمثلة عملية للمبتدئين في البرمجة.",
    author: "نور أحمد",
    downloads: 12,
  },
];

function Contributions() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("الكل");
  const [selectedContribution, setSelectedContribution] = useState(null);

  const filteredContributions = useMemo(() => {
    return contributions.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());

      const matchesType = type === "الكل" || item.type === type;

      return matchesSearch && matchesType;
    });
  }, [search, type]);

  return (
    <main className="cm-dashboard cm-contributions-page" dir="rtl">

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
            <Link to="/contributions" className="cm-nav-active">
              المساهمات
            </Link>
            <Link to="/groups">المجموعات الدراسية</Link>
            <Link to="/events">الفعاليات</Link>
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

      <div className="cm-contributions-container">

        {/* Hero */}
        <section className="cm-contributions-hero">
          <div>
            <span className="cm-contributions-eyebrow">
              <BookOpen size={14} />
              مجتمع CampusMate التعليمي
            </span>

            <h1>المساهمات الدراسية</h1>

            <p>
              شارك المعرفة واستفد من الملخصات والمصادر التعليمية
              التي يقدمها زملاؤك.
            </p>
          </div>

          <div className="cm-contributions-hero-icon">
            <BookOpen size={62} strokeWidth={1.4} />
          </div>

          <button
            type="button"
            className="cm-contributions-add"
            onClick={() =>
              alert("سيتم تفعيل إضافة مساهمة عند ربط Backend.")
            }
          >
            <Plus size={16} />
            إضافة مساهمة
          </button>
        </section>

        {/* Statistics */}
        <section className="cm-contributions-stats">
          <article>
            <div className="cm-contribution-stat-icon">
              <BookOpen size={19} />
            </div>
            <div>
              <strong>128</strong>
              <span>إجمالي المساهمات</span>
            </div>
          </article>

          <article>
            <div className="cm-contribution-stat-icon">
              <Download size={19} />
            </div>
            <div>
              <strong>540</strong>
              <span>إجمالي التحميلات</span>
            </div>
          </article>

          <article>
            <div className="cm-contribution-stat-icon">
              <UsersIcon />
            </div>
            <div>
              <strong>65</strong>
              <span>طالب مساهم</span>
            </div>
          </article>
        </section>

        {/* Search */}
        <section className="cm-contributions-toolbar">

          <div className="cm-contributions-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="ابحث عن ملخص أو مصدر تعليمي..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="cm-contributions-filter">
            <SlidersHorizontal size={16} />
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="الكل">جميع المساهمات</option>
              <option value="ملخص دراسي">ملخصات دراسية</option>
              <option value="مصدر تعليمي">مصادر تعليمية</option>
            </select>
          </div>

        </section>

        {/* Heading */}
        <section className="cm-contributions-heading">
          <div>
            <h2>استكشف المساهمات</h2>
            <p>مصادر تعليمية شاركها الطلاب لمساعدة بعضهم</p>
          </div>

          <span>{filteredContributions.length} مساهمة</span>
        </section>

        {/* Cards */}
        {filteredContributions.length > 0 ? (
          <section className="cm-contributions-grid">
            {filteredContributions.map((item) => (
              <article className="cm-contribution-card" key={item.id}>

                <div className="cm-contribution-card-top">
                  <div className="cm-contribution-book-icon">
                    {item.type === "ملخص دراسي" ? (
                      <BookOpen size={22} />
                    ) : (
                      <FileText size={22} />
                    )}
                  </div>

                  <span className="cm-contribution-type">
                    {item.type}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <p className="cm-contribution-description">
                  {item.description}
                </p>

                <div className="cm-contribution-meta">
                  <span>{item.author}</span>
                  <span>{item.date}</span>
                </div>

                <div className="cm-contribution-card-footer">
                  <span>
                    <Download size={13} />
                    {item.downloads} تحميل
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedContribution(item)}
                  >
                    عرض التفاصيل
                    <ArrowLeft size={13} />
                  </button>
                </div>

              </article>
            ))}
          </section>
        ) : (
          <div className="cm-contributions-empty">
            <Search size={32} />
            <h3>لا توجد نتائج</h3>
            <p>جرب البحث بكلمات أخرى أو تغيير نوع المساهمة.</p>
          </div>
        )}

        <footer className="cm-contributions-footer">
          © 2026 CampusMate - جميع الحقوق محفوظة
        </footer>

      </div>

      {/* Details Modal */}
      {selectedContribution && (
        <div
          className="cm-contribution-modal-overlay"
          onClick={() => setSelectedContribution(null)}
        >
          <div
            className="cm-contribution-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="cm-contribution-modal-close"
              type="button"
              onClick={() => setSelectedContribution(null)}
            >
              ×
            </button>

            <div className="cm-contribution-book-icon">
              <BookOpen size={25} />
            </div>

            <span className="cm-contribution-type">
              {selectedContribution.type}
            </span>

            <h2>{selectedContribution.title}</h2>

            <p>{selectedContribution.description}</p>

            <div className="cm-contribution-modal-info">
              <span>المساهم: {selectedContribution.author}</span>
              <span>تاريخ الإضافة: {selectedContribution.date}</span>
              <span>عدد التحميلات: {selectedContribution.downloads}</span>
            </div>


            <button
              type="button"
              className="cm-contribution-modal-button"
              onClick={() =>
                alert("سيتم ربط عرض الملف وتحميله لاحقاً.")
              }
            >
              <Eye size={16} />
              عرض الملف
            </button>
          </div>
        </div>
      )}

    </main>
  );
}

function UsersIcon() {
  return <UserRound size={19} />;
}

export default Contributions;
