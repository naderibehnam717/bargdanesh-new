"use client";

import { useState } from "react";

interface SendEmailButtonProps {
  userId: string;
  userEmail: string;
  userName: string | null;
}

export default function SendEmailButton({
  userId,
  userEmail,
  userName,
}: SendEmailButtonProps) {
  const [showForm, setShowForm] = useState(false);
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setSending(true);

    try {
      const res = await fetch("/api/admin/email/send-single", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, subject, content }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage({ type: "error", text: data.error || "خطا در ارسال" });
        return;
      }

      setMessage({ type: "success", text: "✅ ایمیل با موفقیت ارسال شد" });
      setSubject("");
      setContent("");
      setTimeout(() => {
        setShowForm(false);
        setMessage(null);
      }, 2000);
    } catch {
      setMessage({ type: "error", text: "خطا در ارتباط با سرور" });
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setShowForm(true)}
        style={{
          padding: "6px 12px",
          borderRadius: "8px",
          background: "#dbeafe",
          color: "#1e40af",
          border: "none",
          cursor: "pointer",
          fontSize: "12px",
          fontWeight: 700,
          fontFamily: "inherit",
        }}
      >
        📧 ایمیل
      </button>

      {showForm && (
        <div
          onClick={() => setShowForm(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "24px",
              maxWidth: "600px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              direction: "rtl",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
              }}
            >
              <h3 style={{ fontSize: "18px", fontWeight: 700, margin: 0 }}>
                📧 ارسال ایمیل به {userName || userEmail}
              </h3>
              <button
                onClick={() => setShowForm(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  fontSize: "20px",
                  cursor: "pointer",
                  color: "#666",
                }}
              >
                ✕
              </button>
            </div>

            {message && (
              <div
                style={{
                  padding: "10px",
                  borderRadius: "8px",
                  marginBottom: "16px",
                  background: message.type === "success" ? "#d1fae5" : "#fee2e2",
                  color: message.type === "success" ? "#065f46" : "#991b1b",
                  fontSize: "13px",
                  fontWeight: 600,
                }}
              >
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "16px" }}>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "13px",
                    fontWeight: 700,
                    marginBottom: "6px",
                  }}
                >
                  📬 گیرنده:
                </label>
                <div
                  style={{
                    padding: "10px 14px",
                    background: "#f8fafc",
                    borderRadius: "8px",
                    fontSize: "13px",
                    color: "#475569",
                    direction: "ltr",
                    textAlign: "left",
                  }}
                >
                  {userEmail}
                </div>
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "13px",
                    fontWeight: 700,
                    marginBottom: "6px",
                  }}
                >
                  موضوع *
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="موضوع ایمیل"
                  required
                  maxLength={200}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: "1px solid #e5e5e5",
                    borderRadius: "8px",
                    fontSize: "14px",
                    fontFamily: "inherit",
                    outline: "none",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "13px",
                    fontWeight: 700,
                    marginBottom: "6px",
                  }}
                >
                  متن ایمیل *
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="متن ایمیل رو اینجا بنویس..."
                  required
                  rows={8}
                  maxLength={5000}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: "1px solid #e5e5e5",
                    borderRadius: "8px",
                    fontSize: "14px",
                    fontFamily: "inherit",
                    outline: "none",
                    resize: "vertical",
                    lineHeight: 1.9,
                  }}
                />
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn btn--ghost"
                  style={{ flex: 1 }}
                >
                  لغو
                </button>
                <button
                  type="submit"
                  disabled={sending}
                  className="btn btn--primary"
                  style={{ flex: 2 }}
                >
                  {sending ? "⏳ در حال ارسال..." : "📤 ارسال ایمیل"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}