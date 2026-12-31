
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  UserRound,
  Home,
  BookOpen,
  Users,
  CalendarDays,
  FileText,
  CheckCheck,
  Trash2,
  MessageCircle,
  Trophy,
  Clock,
  Info,
  ArrowLeft,
} from "lucide-react";

import "./Dashboard.css";
import "./Notifications.css";

const initialNotifications = [
  {
    id: 1,
    type: "group",
    title: "دعوة للانضمام إلى مجموعة",
    message: "تمت دعوتك للانضمام إلى مجموعة دراسة البرمجة.",
    time: "منذ 10 دقائق",
    date: "اليوم",
    unread: true,
  },
  {
    id: 2,
    type: "event",
    title: "فعالية جديدة",
    message: "تمت إضافة فعالية جديدة بعنوان يوم التكنولوجيا والابتكار.",
    time: "منذ ساعة",
    date: "اليوم",
    unread: true,
  },
  {
    id: 3,
    type: "material",
    title: "مادة دراسية جديدة",
    message: "تمت إضافة ملف جديد إلى قسم مواد البرمجة.",
    time: "منذ 3 ساعات",
    date: "اليوم",
    unread: true,
  },
  {
    id: 4,
    type: "achievement",
    title: "مساهمة ناجحة",
    message: "تم قبول المساهمة التي قمت بإضافتها إلى المنصة.",
    time: "أمس",
    date: "أمس",
    unread: false,
  },
  {
    id: 5,
    type: "system",
    title: "تحديث CampusMate",
    message: "تمت إضافة تحسينات جديدة لتجربة استخدام المنصة.",
    time: "منذ يومين",
    date: "أمس",
    unread: false,
  },
];

const notificationIcons = {
  group: Users,
  event: CalendarDays,
  material: BookOpen,
  achievement: Trophy,
  system: Info,
};

export default function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("all");

  const unreadCount = notifications.filter((item) => item.unread).length;

  const filteredNotifications = notifications.filter((item) => {
    if (filter === "unread") return item.unread;
    if (filter === "read") return !item.unread;
    return true;
  });

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, unread: false }))
    );
  };

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, unread: false } : item
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <main className="cm-dashboard cm-notifications-page" dir="rtl">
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
            <Link to="/events">الفعاليات</Link>
          </nav>

          <div className="cm-navbar-actions">
            <Link
              to="/notifications"
              className="cm-icon-button cm-notification-active"
              aria-label="الإشعارات"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="cm-notification-dot"></span>
              )}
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

      <div className="cm-notifications-container">
        <section className="cm-notifications-heading">
          <div>
            <span className="cm-notifications-eyebrow">
              مركز التنبيهات
            </span>
            <h1>الإشعارات</h1>
            <p>تابع آخر التحديثات والأنشطة المتعلقة بحسابك.</p>
          </div>

          <div className="cm-notifications-heading-icon">
            <Bell size={28} />
            {unreadCount > 0 && <span>{unreadCount}</span>}
          </div>
        </section>

        <section className="cm-notifications-summary">
          <div className="cm-notifications-summary-icon">
            <Bell size={22} />
          </div>
          <div>
            <strong>{unreadCount} إشعارات غير مقروءة</strong>
            <p>ابقَ على اطلاع بكل ما هو جديد في CampusMate.</p>
          </div>
          <button onClick={markAllAsRead}>
            <CheckCheck size={17} />
            تحديد الكل كمقروء
          </button>
        </section>

        <section className="cm-notifications-panel">
          <div className="cm-notifications-toolbar">
            <div className="cm-notifications-tabs">
              <button
                className={filter === "all" ? "active" : ""}
                onClick={() => setFilter("all")}
              >
                الكل
                <span>{notifications.length}</span>
              </button>

              <button
                className={filter === "unread" ? "active" : ""}
                onClick={() => setFilter("unread")}
              >
                غير المقروءة
                <span>{unreadCount}</span>
              </button>

              <button
                className={filter === "read" ? "active" : ""}
                onClick={() => setFilter("read")}
              >
                المقروءة
              </button>
            </div>

            <button className="cm-notifications-clear" onClick={clearAll}>
              <Trash2 size={16} />
              حذف الكل
            </button>
          </div>

          {filteredNotifications.length > 0 ? (
            <div className="cm-notifications-list">
              {filteredNotifications.map((notification) => {
                const Icon =
                  notificationIcons[notification.type] || Info;

                return (
                  <article
                    className={`cm-notification-item ${
                      notification.unread ? "unread" : ""
                    }`}
                    key={notification.id}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div
                      className={`cm-notification-item-icon ${notification.type}`}
                    >
                      <Icon size={21} />
                    </div>

                    <div className="cm-notification-item-content">
                      <div className="cm-notification-item-title">
                        <h3>{notification.title}</h3>
                        {notification.unread && (
                          <span className="cm-unread-label">
                            جديد
                          </span>
                        )}
                      </div>

                      <p>{notification.message}</p>

                      <span className="cm-notification-time">
                        <Clock size={14} />
                        {notification.time}
                      </span>
                    </div>

                    <div className="cm-notification-item-actions">
                      {notification.unread && (
                        <button
                          title="تحديد كمقروء"
                          onClick={(event) => {
                            event.stopPropagation();
                            markAsRead(notification.id);
                          }}
                        >
                          <CheckCheck size={17} />
                        </button>
                      )}

                      <button
                        title="حذف الإشعار"
                        onClick={(event) => {
                          event.stopPropagation();
                          deleteNotification(notification.id);
                        }}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="cm-notifications-empty">
              <div>
                <Bell size={32} />
              </div>
              <h3>لا توجد إشعارات</h3>
              <p>ستظهر هنا الإشعارات والتحديثات الجديدة.</p>
            </div>
          )}
        </section>

        <div className="cm-notifications-back">
          <Link to="/dashboard">
            العودة إلى الرئيسية
            <ArrowLeft size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
}
