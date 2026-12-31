
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Bell,
  UserRound,
  Home,
  Users,
  BookOpen,
  Search,
  FileText,
  MessageCircle,
  Plus,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  X,
} from "lucide-react";

import "./Dashboard.css";
import "./GroupDetails.css";

const groupData = {
  1: {
    title: "مجموعة مراجعة امتحان التخصص – هياكل البيانات",
    category: "مواد جامعية",
    members: 18,
    posts: 12,
  },
  2: {
    title: "حل مسائل هياكل البيانات",
    category: "مواد جامعية",
    members: 18,
    posts: 12,
  },
  3: {
    title: "تطوير تطبيقات الويب",
    category: "مشاريع تطبيقية",
    members: 12,
    posts: 9,
  },
  4: {
    title: "ورشة تصميم واجهات المستخدم",
    category: "مشاريع تطبيقية",
    members: 15,
    posts: 10,
  },
  5: {
    title: "مخيم شبكات الحاسوب",
    category: "مراجعة دراسية",
    members: 9,
    posts: 7,
  },
  6: {
    title: "حلقة الخوارزميات والمنطق",
    category: "مراجعة دراسية",
    members: 8,
    posts: 6,
  },
};

const initialPosts = [
  {
    id: 1,
    author: "أحمد خالد",
    initials: "أح",
    date: "منذ ساعتين",
    text: "ما هي أفضل طريقة لفهم Linked Lists؟ وهل تنصحون بالتدرب على أمثلة Java قبل الامتحان؟",
    comments: 5,
  },
  {
    id: 2,
    author: "سارة محمد",
    initials: "سم",
    date: "منذ 5 ساعات",
    text: "شاركت مجموعة من الملاحظات المهمة حول موضوع Binary Trees. أتمنى أن تفيدكم في المراجعة.",
    comments: 8,
  },
  {
    id: 3,
    author: "محمد علي",
    initials: "مع",
    date: "منذ يوم",
    text: "هل يمكن لأحد توضيح الفرق بين Static Queue و Linked Queue مع مثال عملي؟",
    comments: 3,
  },
  {
    id: 4,
    author: "ليان أحمد",
    initials: "لأ",
    date: "منذ يومين",
    text: "بدأت مراجعة Sorting Algorithms. ما الموضوعات التي يجب التركيز عليها أكثر؟",
    comments: 6,
  },
];

const membersData = [
  { name: "أحمد خالد", role: "مشرف المجموعة" },
  { name: "سارة محمد", role: "عضو" },
  { name: "محمد علي", role: "عضو" },
  { name: "ليان أحمد", role: "عضو" },
];

const filesData = [
  { name: "ملخص هياكل البيانات.pdf", type: "ملخص دراسي" },
  { name: "Binary Trees Notes.pdf", type: "ملاحظات" },
  { name: "Java Practice Questions.pdf", type: "أسئلة تدريبية" },
];

function GroupDetails() {
  const { id } = useParams();

  const group = groupData[id] || groupData[1];

  const [activeTab, setActiveTab] = useState("posts");
  const [search, setSearch] = useState("");
  const [posts, setPosts] = useState(initialPosts);
  const [showForm, setShowForm] = useState(false);
  const [newPost, setNewPost] = useState("");

  const filteredPosts = useMemo(() => {
    return posts.filter((post) =>
      post.text.toLowerCase().includes(search.toLowerCase()) ||
      post.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [posts, search]);

  const handleAddPost = (event) => {
    event.preventDefault();

    if (!newPost.trim()) return;

    const post = {
      id: Date.now(),
      author: "أحمد خالد",
      initials: "أح",
      date: "الآن",
      text: newPost.trim(),
      comments: 0,
    };

    setPosts((previous) => [post, ...previous]);
    setNewPost("");
    setShowForm(false);
    setActiveTab("posts");
  };

  return (
    <main className="cm-dashboard cm-group-details-page" dir="rtl">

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

      <div className="cm-group-details-container">

        {/* Breadcrumb */}
        <div className="cm-group-breadcrumb">
          <Link to="/dashboard">
            <Home size={13} />
            الرئيسية
          </Link>

          <ChevronLeft size={13} />

          <Link to="/groups">المجموعات الدراسية</Link>

          <ChevronLeft size={13} />

          <span>تفاصيل المجموعة</span>
        </div>

        {/* Group Header */}
        <section className="cm-group-info-card">

          <div className="cm-group-info-main">

            <div className="cm-group-info-icon">
              <Users size={25} />
            </div>

            <div>
              <span className="cm-group-info-category">
                <GraduationCap size={13} />
                {group.category}
              </span>

              <h1>{group.title}</h1>

              <p>
                مساحة للتعاون وتبادل المعرفة ومناقشة
                المواضيع الدراسية مع أعضاء المجموعة.
              </p>
            </div>

          </div>

          <div className="cm-group-info-stats">

            <div className="cm-group-info-stat">
              <Users size={17} />
              <strong>{group.members}</strong>
              <span>عضو</span>
            </div>

            <div className="cm-group-info-stat">
              <FileText size={17} />
              <strong>{group.posts}</strong>
              <span>منشور</span>
            </div>

          </div>

        </section>

        {/* Tabs */}
        <section className="cm-group-tabs-section">

          <div className="cm-group-tabs">
            <button
              type="button"
              className={activeTab === "posts" ? "active" : ""}
              onClick={() => setActiveTab("posts")}
            >
              <MessageCircle size={15} />
              المنشورات
            </button>

            <button
              type="button"
              className={activeTab === "members" ? "active" : ""}
              onClick={() => setActiveTab("members")}
            >
              <Users size={15} />
              الأعضاء
            </button>

            <button
              type="button"
              className={activeTab === "files" ? "active" : ""}
              onClick={() => setActiveTab("files")}
            >
              <FileText size={15} />
              الملفات
            </button>
          </div>

          {/* Search and Add Post */}
          <div className="cm-group-tools">

            <div className="cm-group-search">
              <Search size={17} />

              <input
                type="text"
                placeholder={
                  activeTab === "posts"
                    ? "ابحث داخل المجموعة..."
                    : "البحث..."
                }
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {activeTab === "posts" && (
              <button
                type="button"
                className="cm-group-add-button"
                onClick={() => setShowForm(true)}
              >
                <Plus size={16} />
                منشور جديد
              </button>
            )}

          </div>

          {/* New Post Form */}
          {showForm && (
            <form
              className="cm-group-new-post"
              onSubmit={handleAddPost}
            >
              <div className="cm-group-new-post-heading">
                <h3>إضافة منشور جديد</h3>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  aria-label="إغلاق"
                >
                  <X size={18} />
                </button>
              </div>

              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="اكتب ما تريد مشاركته مع أعضاء المجموعة..."
                required
              />

              <button type="submit" className="cm-group-add-button">
                نشر
              </button>
            </form>
          )}

          {/* Posts */}
          {activeTab === "posts" && (
            <div className="cm-group-posts-grid">

              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <article className="cm-group-post-card" key={post.id}>

                    <div className="cm-group-post-header">

                      <div className="cm-group-post-author">
                        <div className="cm-group-post-avatar">
                          {post.initials}
                        </div>

                        <div>
                          <strong>{post.author}</strong>
                          <span>{post.date}</span>
                        </div>
                      </div>

                      <span className="cm-group-post-tag">منشور</span>

                    </div>

                    <p>{post.text}</p>

                    <div className="cm-group-post-footer">
                      <span>
                        <MessageCircle size={14} />
                        {post.comments} تعليقات
                      </span>

                      <button type="button">
                        عرض المناقشة
                        <ChevronLeft size={14} />
                      </button>
                    </div>

                  </article>
                ))
              ) : (
                <div className="cm-group-details-empty">
                  لا توجد منشورات مطابقة لبحثك.
                </div>
              )}

            </div>
          )}

          {/* Members */}
          {activeTab === "members" && (
            <div className="cm-group-members-list">

              {membersData
                .filter((member) =>
                  member.name.includes(search)
                )
                .map((member, index) => (
                  <div className="cm-group-member-row" key={index}>
                    <div className="cm-group-member-avatar">
                      <UserRound size={19} />
                    </div>

                    <div>
                      <strong>{member.name}</strong>
                      <span>{member.role}</span>
                    </div>
                  </div>
                ))}

            </div>
          )}

          {/* Files */}
          {activeTab === "files" && (
            <div className="cm-group-files-list">

              {filesData
                .filter((file) =>
                  file.name.toLowerCase().includes(search.toLowerCase())
                )
                .map((file, index) => (
                  <div className="cm-group-file-row" key={index}>
                    <div className="cm-group-file-icon">
                      <FileText size={19} />
                    </div>

                    <div>
                      <strong>{file.name}</strong>
                      <span>{file.type}</span>
                    </div>

                    <BookOpen size={17} />
                  </div>
                ))}

            </div>
          )}

          {/* Pagination */}
          {activeTab === "posts" && filteredPosts.length > 0 && (
            <div className="cm-group-details-pagination">
              <button type="button">
                <ChevronRight size={15} />
              </button>
              <button type="button" className="selected">1</button>
              <button type="button">2</button>
              <button type="button">3</button>
              <button type="button">
                <ChevronLeft size={15} />
              </button>
            </div>
          )}

        </section>

        <footer className="cm-group-details-footer">
          © 2026 CampusMate - جميع الحقوق محفوظة
        </footer>

      </div>
    </main>
  );
}

export default GroupDetails;
