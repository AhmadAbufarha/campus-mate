
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  Bell,
  UserRound,
  Search,
  BookOpen,
  FileText,
  Eye,
  Download,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import "./Dashboard.css";
import "./Materials.css";

const materialsData = [
  {
    id: 1,
    title: "ملخص شامل لمادة أساسيات قواعد البيانات",
    category: "مواد دراسية",
    subject: "قواعد البيانات",
    date: "20 ديسمبر 2026",
    type: "PDF",
  },
  {
    id: 2,
    title: "امتحان النهائي السابق مع الحل",
    category: "امتحانات سابقة",
    subject: "هياكل البيانات",
    date: "18 ديسمبر 2026",
    type: "PDF",
  },
  {
    id: 3,
    title: "محاضرات الخوارزميات المتقدمة",
    category: "مواد دراسية",
    subject: "الخوارزميات",
    date: "15 ديسمبر 2026",
    type: "PDF",
  },
  {
    id: 4,
    title: "ملخص مبادئ تصميم واجهات المستخدم",
    category: "مواد دراسية",
    subject: "تصميم UI/UX",
    date: "12 ديسمبر 2026",
    type: "PDF",
  },
  {
    id: 5,
    title: "امتحان الفصل السابق في شبكات الحاسوب",
    category: "امتحانات سابقة",
    subject: "شبكات الحاسوب",
    date: "10 ديسمبر 2026",
    type: "PDF",
  },
  {
    id: 6,
    title: "مسابقة البرمجة الجامعية",
    category: "مسابقات",
    subject: "البرمجة",
    date: "8 ديسمبر 2026",
    type: "PDF",
  },
];

const tabs = [
  "الكل",
  "مواد دراسية",
  "امتحانات سابقة",
  "مسابقات",
];

function Materials() {
  const [activeTab, setActiveTab] = useState("الكل");
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("الكل");
  const [sort, setSort] = useState("الأحدث أولاً");
  const [previewItem, setPreviewItem] = useState(null);

  const filteredMaterials = useMemo(() => {
    let result = [...materialsData];

    if (activeTab !== "الكل") {
      result = result.filter(
        (item) => item.category === activeTab
      );
    }

    if (subject !== "الكل") {
      result = result.filter(
        (item) => item.subject === subject
      );
    }

    if (search.trim()) {
      const keyword = search.trim().toLowerCase();

      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(keyword) ||
          item.subject.toLowerCase().includes(keyword) ||
          item.category.toLowerCase().includes(keyword)
      );
    }

    if (sort === "الأقدم أولاً") {
      result.reverse();
    }

    return result;
  }, [activeTab, search, subject, sort]);

  const handleDownload = (item) => {
    const content = [
      "CampusMate",
      "--------------------",
      item.title,
      `المادة: ${item.subject}`,
      `التصنيف: ${item.category}`,
      `التاريخ: ${item.date}`,
      "",
      "هذا ملف تجريبي.",
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `CampusMate-${item.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <main className="cm-dashboard cm-materials-page" dir="rtl">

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
            <Link to="/dashboard">
              الرئيسية
            </Link>

            <Link
              to="/materials"
              className="cm-nav-active"
            >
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
            <button
              className="cm-icon-button"
              aria-label="الإشعارات"
              type="button"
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

      {/* Main Content */}
      <div className="materials-content">

        {/* Hero */}
        <section className="materials-hero">

          <div className="materials-hero-text">
            <span>المكتبة الجامعية</span>

            <h1>المسابقات والمواد الدراسية</h1>

            <p>
              اكتشف المواد الدراسية والامتحانات السابقة
              والمسابقات التي تساعدك على تطوير مهاراتك.
            </p>
          </div>

          <div className="materials-hero-icon">
            <BookOpen size={55} />
          </div>

        </section>

        {/* Search and Filters */}
        <section className="materials-tools">

          <div className="materials-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="ابحث عن المواد الدراسية أو المسابقات..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="materials-selects">

            <div className="select-wrapper">
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="الكل">جميع المواد</option>
                <option value="قواعد البيانات">قواعد البيانات</option>
                <option value="هياكل البيانات">هياكل البيانات</option>
                <option value="الخوارزميات">الخوارزميات</option>
                <option value="تصميم UI/UX">تصميم UI/UX</option>
                <option value="شبكات الحاسوب">شبكات الحاسوب</option>
                <option value="البرمجة">البرمجة</option>
              </select>

              <ChevronDown size={15} />
            </div>

            <div className="select-wrapper">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="الأحدث أولاً">
                  الأحدث أولاً
                </option>

                <option value="الأقدم أولاً">
                  الأقدم أولاً
                </option>
              </select>

              <ChevronDown size={15} />
            </div>

          </div>
        </section>

        {/* Tabs */}
        <section className="materials-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={
                activeTab === tab ? "selected" : ""
              }
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </section>

        {/* Heading */}
        <div className="materials-list-heading">
          <div>
            <h2>المواد المتاحة</h2>
            <p>
              تصفح الملفات والموارد التعليمية المتاحة
            </p>
          </div>

          <span>
            {filteredMaterials.length} عناصر
          </span>
        </div>

        {/* Materials List */}
        <section className="materials-list">

          {filteredMaterials.length > 0 ? (
            filteredMaterials.map((item) => (

              <article
                className="material-card"
                key={item.id}
              >

                <div className="material-info">

                  <div className="material-file-icon">
                    <FileText size={23} />
                  </div>

                  <div className="material-details">

                    <h3>{item.title}</h3>

                    <div className="material-meta">
                      <span className="material-category">
                        {item.category}
                      </span>

                      <span>{item.subject}</span>

                      <span>{item.date}</span>
                    </div>

                  </div>
                </div>

                <div className="material-actions">

                  <button
                    type="button"
                    className="material-preview"
                    onClick={() => setPreviewItem(item)}
                  >
                    <Eye size={15} />
                    معاينة
                  </button>

                  <button
                    type="button"
                    className="material-download"
                    onClick={() => handleDownload(item)}
                  >
                    <Download size={15} />
                    تحميل
                  </button>

                </div>

              </article>

            ))
          ) : (

            <div className="materials-empty">
              <BookOpen size={35} />

              <h3>لا توجد نتائج</h3>

              <p>
                جرّب تغيير كلمات البحث أو اختيار تصنيف آخر.
              </p>
            </div>

          )}

        </section>

        {/* Preview Modal */}
        {previewItem && (

          <div
            className="material-modal-overlay"
            onClick={() => setPreviewItem(null)}
          >

            <div
              className="material-modal"
              onClick={(e) => e.stopPropagation()}
            >

              <button
                type="button"
                className="material-modal-close"
                onClick={() => setPreviewItem(null)}
                aria-label="إغلاق"
              >
                <X size={20} />
              </button>

              <div className="material-file-icon modal-file-icon">
                <FileText size={30} />
              </div>

              <h2>{previewItem.title}</h2>

              <p>
                المادة: {previewItem.subject}
              </p>

              <p>
                التصنيف: {previewItem.category}
              </p>

              <p className="modal-note">
                هذه معاينة تجريبية. سيتم عرض محتوى الملف
                الفعلي عند ربط الصفحة بقاعدة البيانات والملفات.
              </p>

              <button
                type="button"
                className="material-download modal-download"
                onClick={() => handleDownload(previewItem)}
              >
                <Download size={16} />
                تحميل
              </button>

            </div>
          </div>

        )}

        {/* Footer */}
        <footer className="cm-dashboard-footer">
          © 2026 CampusMate - جميع الحقوق محفوظة
        </footer>

      </div>
    </main>
  );
}

export default Materials;
