"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import PdfSection from "./PdfSection";

interface ProtectedPdfSectionProps {
  questionUrl?: string;
  answerUrl?: string;
  fileTitle: string;
}

export default function ProtectedPdfSection({
  questionUrl,
  answerUrl,
  fileTitle,
}: ProtectedPdfSectionProps) {
  const { data: session, status } = useSession();

  // ─── در حال بارگذاری ───
  if (status === "loading") {
    return (
      <div
        style={{
          padding: "60px 20px",
          textAlign: "center",
          background: "#f8fafc",
          borderRadius: "16px",
          border: "1px dashed #cbd5e1",
        }}
      >
        <div style={{ fontSize: "32px", marginBottom: "12px" }}>⏳</div>
        <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>
          در حال بارگذاری...
        </p>
      </div>
    );
  }

  // ─── کاربر لاگین نکرده ───
  if (!session?.user) {
    return (
      <div
        style={{
          position: "relative",
          padding: "60px 24px",
          background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
          borderRadius: "16px",
          border: "2px solid #f59e0b",
          textAlign: "center",
          overflow: "hidden",
          boxShadow: "0 8px 24px rgba(245, 158, 11, 0.15)",
        }}
      >
        {/* ─── درخشش ─── */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-50%",
            right: "-20%",
            width: "200px",
            height: "200px",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              fontSize: "64px",
              marginBottom: "16px",
              filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))",
            }}
          >
            🔒
          </div>

          <h3
            style={{
              fontSize: "22px",
              fontWeight: 800,
              color: "#92400e",
              margin: "0 0 12px",
            }}
          >
            برای مشاهده‌ی فایل، وارد شوید
          </h3>

          <p
            style={{
              fontSize: "15px",
              color: "#92400e",
              margin: "0 0 24px",
              lineHeight: 1.9,
              maxWidth: "500px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            مشاهده و دانلود فایل‌ها فقط برای کاربران عضو امکان‌پذیر است. ثبت‌نام
            رایگانه و فقط چند ثانیه طول می‌کشه.
          </p>

          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/signup"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 28px",
                background: "linear-gradient(135deg, #f59e0b, #d97706)",
                color: "#fff",
                borderRadius: "12px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 700,
                boxShadow: "0 4px 12px rgba(245, 158, 11, 0.3)",
              }}
            >
              📝 ثبت‌نام رایگان
            </Link>
            <Link
              href="/login"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 28px",
                background: "#fff",
                color: "#92400e",
                borderRadius: "12px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 700,
                border: "2px solid #f59e0b",
              }}
            >
              🔐 ورود
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ─── کاربر لاگین کرده → PDF ───
  return (
    <PdfSection
      questionUrl={questionUrl}
      answerUrl={answerUrl}
      fileTitle={fileTitle}
    />
  );
}