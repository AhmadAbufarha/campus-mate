
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  UserRound,
  Search,
  Users,
  GraduationCap,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  Plus,
} from "lucide-react";

import "./Dashboard.css";
import "./Groups.css";

const groupsData = [
  {
    id: 1,
    title: "مجموعة مراجعة امتحان التخصص – هياكل البيانات",
    category: "مواد جامعية",
    members: 18,
    maxMembers: 20,
    joined: false,
  },
  {
    id: 2,
    title: "حل مسائل هياكل البيانات",
    category: "مواد جامعية",
    members: 18,
    maxMembers: 25,
    joined: true,
  },
  {
    id: 3,
    title: "تطوير تطبيقات الويب",
    category: "مشاريع تطبيقية",
    members: 12,
    maxMembers: 20,
    joined: false,
  },
  {
    id: 4,
    title: "ورشة تصميم واجهات المستخدم",
    category: "مشاريع تطبيقية",
    members: 15,
    maxMembers: 20,
    joined: false,
  },
  {
    id: 5,
    title: "مخيم شبكات الحاسوب",
    category: "مراجعة دراسية",
    members: 9,
    maxMembers: 15,
    joined: true,
  },
  {
    id: 6,
    title: "حلقة الخوارزميات والمنطق",
    category: "مراجعة دراسية",
    members: 8,
    maxMembers: 15,
    joined: false,
  },
];

function Groups() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("الكل");
  const [groups, setGroups] = useState(groupsData);
  const [page, setPage] = useState(1);

  const filteredGroups = useMemo(() => {
    return groups.filter((group) => {
      const matchesSearch = group.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "الكل" || group.category === filter;

      return matchesSearch && matchesFilter;
    });
  }, [groups, search, filter]);

  const handleJoin = (id) => {
    setGroups((previous) =>
      previous.map((group) => {
        if (group.id !== id) return group;

        const isJoined = !group.joined;

        return {
          ...group,
          joined: isJoined,
          members: group.members + (isJoined ? 1 : -1),
        };
      })
    );
  };

  return (
    <main className="cm-dashboard cm-groups-page" dir="rtl">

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
            <Link to="/groups" className="cm-nav-active">
              المجموعات الدراسية
            </Link>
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

      {/* Main Content */}
      <div className="cm-groups-container">

        {/* Hero */}
        <section className="cm-groups-hero">
          <div className="cm-groups-hero-decoration">
            <Users size={65} />
          </div>

          <div className="cm-groups-hero-content">
            <span>مساحة التعلم المشترك</span>
            <h1>المجموعات الدراسية</h1>
            <p>
              انضم إلى مجموعات الطلاب وشارك المعرفة
              وتعاون مع زملائك لتحقيق أهدافك الأكاديمية.
            </p>
          </div>
        </section>

        {/* Search */}
        <section className="cm-groups-search-section">

          <div className="cm-groups-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="ابحث عن مجموعة دراسية..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <div className="cm-groups-filter">
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="الكل">جميع التصنيفات</option>
              <option value="مواد جامعية">مواد جامعية</option>
              <option value="مشاريع تطبيقية">مشاريع تطبيقية</option>
              <option value="مراجعة دراسية">مراجعة دراسية</option>
            </select>
            <ChevronDown size={15} />
          </div>

        </section>

        {/* Section Heading */}
        <section className="cm-groups-list-section">

          <div className="cm-groups-list-heading">
            <div>
              <h2>جميع المجموعات</h2>
              <p>اكتشف المجموعات المناسبة لاهتماماتك</p>
            </div>

            <span className="cm-groups-count">
              {filteredGroups.length} مجموعة
            </span>
          </div>

          {/* Groups Grid */}
          {filteredGroups.length > 0 ? (
            <div className="cm-groups-grid">

              {filteredGroups.map((group) => (
                <article
                  className="cm-group-card"
                  key={group.id}
                >

                  <div className="cm-group-card-top">
                    <span className="cm-group-category">
                      <GraduationCap size={13} />
                      {group.category}
                    </span>

                    <span className="cm-group-members">
                      <Users size={13} />
                      {group.members} / {group.maxMembers}
                    </span>
                  </div>

                  <h3>{group.title}</h3>

                  <div className="cm-group-card-bottom">

                    <Link
                      to={`/groups/${group.id}`}
                      className="cm-group-details-link"
                    >
                      عرض التفاصيل
                      <ChevronLeft size={14} />
                    </Link>

                    <button
                      type="button"
                      className={
                        group.joined
                          ? "cm-group-join joined"
                          : "cm-group-join"
                      }
                      onClick={() => handleJoin(group.id)}
                    >
                      {group.joined ? (
                        <>
                          <Check size={14} />
                          منضم
                        </>
                      ) : (
                        <>
                          <Plus size={14} />
                          انضمام
                        </>
                      )}
                    </button>

                  </div>

                </article>
              ))}

            </div>
          ) : (
            <div className="cm-groups-empty">
              <Search size={30} />
              <h3>لا توجد مجموعات مطابقة لبحثك</h3>
              <p>جرّب تغيير كلمة البحث أو التصنيف.</p>
            </div>
          )}

          {/* Pagination */}
          {filteredGroups.length > 0 && (
            <div className="cm-groups-pagination">
              <button
                type="button"
                aria-label="السابق"
                onClick={() => setPage(Math.max(1, page - 1))}
              >
                <ChevronRight size={15} />
              </button>

              {[1, 2, 3].map((number) => (
                <button
                  type="button"
                  key={number}
                  className={page === number ? "selected" : ""}
                  onClick={() => setPage(number)}
                >
                  {number}
                </button>
              ))}

              <button
                type="button"
                aria-label="التالي"
                onClick={() => setPage(Math.min(3, page + 1))}
              >
                <ChevronLeft size={15} />
              </button>
            </div>
          )}

        </section>

        <footer className="cm-groups-footer">
          © 2026 CampusMate - جميع الحقوق محفوظة
        </footer>

      </div>
    </main>
  );
}

export default Groups;
