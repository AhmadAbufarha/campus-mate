import { Link } from "react-router-dom";
import { useState } from "react";
import {
  GraduationCap,
  Bot,
  UserRound,
  Bell,
  Search,
  Send,
  Sparkles,
  BookOpen,
  Lightbulb,
  FileText,
  Plus,
  Home,
} from "lucide-react";

import "./Assistant.css";

const suggestions = [
  "اشرح لي مفهوم هياكل البيانات",
  "ساعدني في حل سؤال برمجي",
  "ما الفرق بين Array و LinkedList؟",
];

function Assistant() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "user",
      text: "ما الفرق بين المصفوفة والقائمة المرتبطة؟ وكيف أستخدم كلاً منهما؟",
    },
    {
      sender: "assistant",
      text: "أهلاً بك! إليك مقارنة مبسطة تساعدك على فهم المفهومين:",
      details: [
        {
          title: "المصفوفات (Arrays)",
          description:
            "تُخزّن العناصر في مواقع متجاورة في الذاكرة، ويمكن الوصول إلى العناصر باستخدام الفهرس (Index) بسرعة.",
        },
        {
          title: "القوائم المرتبطة (Linked Lists)",
          description:
            "تتكون من عقد (Nodes)، وكل عقدة تحتوي على بيانات ورابط إلى العقدة التالية.",
        },
        {
          title: "متى نستخدم كل واحدة؟",
          description:
            "استخدمي المصفوفات عندما تحتاجين إلى وصول سريع بالعناوين، والقوائم المرتبطة عندما تحتاجين إلى إضافة العناصر وحذفها بمرونة.",
        },
      ],
    },
  ]);

  const handleSend = (text = message) => {
    const cleanMessage = text.trim();

    if (!cleanMessage) return;

    setMessages((previous) => [
      ...previous,
      {
        sender: "user",
        text: cleanMessage,
      },
      {
        sender: "assistant",
        text:
          "تم استلام سؤالك بنجاح. هذه واجهة تجريبية للمساعد الدراسي، وسيتم ربطها بالموديل الذكي لاحقاً لتقديم إجابات مخصصة لسؤالك.",
      },
    ]);

    setMessage("");
  };

  return (
    <main className="cm-assistant-page" dir="rtl">
      {/* Navbar */}
      <header className="cm-assistant-navbar">
        <div className="cm-assistant-nav-inner">
          <a href="/dashboard" className="cm-assistant-brand">
            <div className="cm-assistant-logo">
              <span>C</span>
              <span>M</span>
            </div>
            <div>
              <strong>CampusMate</strong>
              <small>رفيقك الأكاديمي</small>
            </div>
          </a>

          <nav className="cm-assistant-nav-links">
            <a href="/dashboard">
              <Home size={15} />
              الرئيسية
            </a>
            <Link to="/materials">
             المساقات
            </Link>
            <a href="/contributions">المساهمات</a>
            <a href="/groups">المجموعات الدراسية</a>
            <a href="/events">الفعاليات</a>
          </nav>

          <div className="cm-assistant-nav-actions">
            <button aria-label="البحث">
              <Search size={18} />
            </button>
            <button aria-label="الإشعارات">
              <Bell size={18} />
            </button>
            <div className="cm-assistant-avatar">
              <UserRound size={18} />
            </div>
            <span>أحمد</span>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div className="cm-assistant-container">
        <div className="cm-assistant-breadcrumb">
          <a href="/dashboard">الرئيسية</a>
          <span>/</span>
          <span>المساعد الدراسي الذكي</span>
        </div>

        <section className="cm-chat-card">
          {/* Chat Header */}
          <div className="cm-chat-header">
            <div className="cm-chat-header-icon">
              <Bot size={23} />
            </div>

            <div>
              <h1>المساعد الدراسي الذكي — CampusMate</h1>
              <p>
                اسأل عن موادك الدراسية واحصل على مساعدة في التعلم والفهم
              </p>
            </div>

            <span className="cm-ai-status">
              <span></span>
              متصل
            </span>
          </div>

          {/* Messages */}
          <div className="cm-chat-messages">
            <div className="cm-chat-day">
              <span>اليوم</span>
            </div>

            {messages.map((item, index) => (
              <div
                className={`cm-message-row ${
                  item.sender === "user" ? "cm-user-row" : "cm-bot-row"
                }`}
                key={index}
              >
                {item.sender === "assistant" && (
                  <div className="cm-message-avatar cm-bot-avatar">
                    <Bot size={17} />
                  </div>
                )}

                <div
                  className={`cm-message-bubble ${
                    item.sender === "user"
                      ? "cm-user-bubble"
                      : "cm-bot-bubble"
                  }`}
                >
                  <p>{item.text}</p>

                  {item.details && (
                    <div className="cm-answer-details">
                      {item.details.map((detail, detailIndex) => (
                        <div className="cm-answer-detail" key={detailIndex}>
                          <h3>{detail.title}</h3>
                          <p>{detail.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {item.sender === "user" && (
                  <div className="cm-message-avatar cm-user-message-avatar">
                    <UserRound size={17} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Suggested Questions */}
          <div className="cm-chat-bottom">
            <div className="cm-suggestions">
              <span className="cm-suggestions-label">
                <Sparkles size={14} />
                أسئلة مقترحة
              </span>

              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  className="cm-suggestion-chip"
                  onClick={() => handleSend(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {/* Message Input */}
            <form
              className="cm-message-form"
              onSubmit={(event) => {
                event.preventDefault();
                handleSend();
              }}
            >
              <input
                type="text"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="اكتب سؤالك هنا..."
                aria-label="اكتب رسالتك"
              />

              <button
                type="submit"
                className="cm-send-button"
                disabled={!message.trim()}
              >
                <Send size={17} />
                إرسال
              </button>
            </form>

            <p className="cm-chat-disclaimer">
              <Lightbulb size={13} />
              قد تحتاج الإجابات إلى مراجعة، استخدم المساعد كأداة للتعلم والفهم.
            </p>
          </div>
        </section>

        {/* Quick Access */}
        <section className="cm-assistant-quick-links">
          <a href="/contributions">
            <div>
              <BookOpen size={19} />
            </div>
            <span>المصادر التعليمية</span>
          </a>

          <a href="/groups">
            <div>
              <GraduationCap size={19} />
            </div>
            <span>المجموعات الدراسية</span>
          </a>

          <a href="/contributions">
            <div>
              <FileText size={19} />
            </div>
            <span>الملخصات والملفات</span>
          </a>
        </section>

        <footer className="cm-assistant-footer">
          © 2026 CampusMate - جميع الحقوق محفوظة
        </footer>
      </div>
    </main>
  );
}

export default Assistant;