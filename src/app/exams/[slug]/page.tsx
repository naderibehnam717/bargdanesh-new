import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFileBySlug, getFilesByType, getAllFiles } from "@/lib/files";
import { subjectContent, fileContent } from "@/lib/examContent";
import FileCard from "@/components/FileCard";
import ProtectedDownloadButtons from "@/components/ProtectedDownloadButtons";
import Breadcrumb from "@/components/Breadcrumb";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import CommentSection from "@/components/CommentSection";
import ProtectedPdfSection from "@/components/ProtectedPdfSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// ─── SSG ───
export async function generateStaticParams() {
  const allFiles = await getAllFiles();
  return allFiles
    .filter((f) => f.type === "نمونه سوال")
    .map((f) => ({ slug: f.slug }));
}

// ─── متادیتا ───
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const file = await getFileBySlug(slug);

  if (!file) {
    return { title: "صفحه یافت نشد" };
  }

  const url = `https://www.bargdanesh.ir/exams/${file.slug}`;
  const title = `${file.title} — دانلود رایگان`;
  const description = `${file.desc} | دانلود رایگان ${file.type} از برگ دانش`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      locale: "fa_IR",
      siteName: "برگ دانش",
      images: [
        {
          url: "/android-chrome-512x512.png",
          width: 512,
          height: 512,
          alt: file.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/android-chrome-512x512.png"],
    },
    keywords: [
      file.title,
      file.category,
      file.type,
      `دانلود ${file.type}`,
      `نمونه سوال ${file.category}`,
      `آزمون ${file.category}`,
      ...(file.author ? [file.author] : []),
    ],
    authors: file.author ? [{ name: file.author }] : [{ name: "برگ دانش" }],
  };
}

// ─── صفحه ───
export default async function ExamDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const file = await getFileBySlug(slug);

  if (!file || file.type !== "نمونه سوال") {
    notFound();
  }

  const allExams = await getFilesByType("نمونه سوال");
  const related = allExams
    .filter((f) => f.category === file.category && f.slug !== file.slug)
    .slice(0, 3);

  const url = `https://www.bargdanesh.ir/exams/${file.slug}`;

  // ─── محتوا: اول مخصوص نمونه سوال، بعد مخصوص رشته ───
  const content =
    fileContent[file.slug] ||
    subjectContent[file.category] || {
      intro:
        "این نمونه سوال با هدف کمک به دانشجویان برای آمادگی در امتحانات تهیه شده. سوالات مطابق با سرفصل‌های درسی طراحی شدن.",
      why: "حل نمونه سوال، مؤثرترین روش برای تثبیت مطالب و آمادگی امتحانه.",
      concerns: [],
    };

  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "نمونه سوال", href: "/exams" },
    { label: file.title },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: file.title,
    description: file.desc,
    inLanguage: "fa-IR",
    learningResourceType: "نمونه سوال",
    ...(file.author && { author: { "@type": "Person", name: file.author } }),
    ...(file.category && { about: file.category }),
    ...(file.level && { educationalLevel: file.level }),
    url,
    publisher: {
      "@type": "Organization",
      name: "برگ دانش",
      url: "https://www.bargdanesh.ir",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumb items={breadcrumbItems} />
      <BreadcrumbSchema items={breadcrumbItems} />

      <section className="page-header">
        <div className="container page-header__inner">
          <span className={`content-card__badge content-card__badge--${file.color}`}>
            {file.category}
          </span>
          <h1 className="page-header__title" style={{ marginTop: "12px" }}>
            {file.title}
          </h1>
          <p className="page-header__subtitle">{file.desc}</p>
        </div>
      </section>

      <main className="section">
        <div className="container">
          <div
            style={{
              maxWidth: "800px",
              margin: "0 auto",
              background: "#fff",
              padding: "32px",
              borderRadius: "12px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
            }}
          >
            <dl
              style={{
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: "12px 24px",
                marginBottom: "32px",
                padding: "20px",
                background: "#f8f9fa",
                borderRadius: "8px",
              }}
            >
              <dt style={{ fontWeight: 600 }}>نوع:</dt>
              <dd>{file.type}</dd>

              <dt style={{ fontWeight: 600 }}>دسته‌بندی:</dt>
              <dd>{file.category}</dd>

              <dt style={{ fontWeight: 600 }}>مقطع:</dt>
              <dd>{file.level}</dd>

              {file.author && (
                <>
                  <dt style={{ fontWeight: 600 }}>منبع / طراح:</dt>
                  <dd>{file.author}</dd>
                </>
              )}
            </dl>

            {/* ─── معرفی ─── */}
            <div style={{ marginBottom: "32px", lineHeight: 2 }}>
              <h2 style={{ fontSize: "20px", marginBottom: "12px", color: "#1a1a1a" }}>
                📝 درباره‌ی این نمونه سوال {file.category}
              </h2>
              <p style={{ color: "#444" }}>{content.intro}</p>
              <p style={{ color: "#444", marginTop: "12px" }}>{file.desc}</p>
            </div>

            {/* ─── چرا این نمونه سوال ─── */}
            <div style={{ marginBottom: "32px", lineHeight: 2 }}>
              <h2 style={{ fontSize: "20px", marginBottom: "12px", color: "#1a1a1a" }}>
                ✨ چرا این نمونه سوال را حل کنیم؟
              </h2>
              <p style={{ color: "#444" }}>{content.why}</p>
            </div>

            {/* ─── دغدغه‌ها ─── */}
            {content.concerns.length > 0 && (
              <div
                style={{
                  marginBottom: "32px",
                  padding: "20px",
                  background: "linear-gradient(135deg, #f0f7ff 0%, #f8f9fa 100%)",
                  borderRadius: "12px",
                  borderRight: "4px solid #0066cc",
                  lineHeight: 2,
                }}
              >
                <h2
                  style={{
                    fontSize: "20px",
                    marginBottom: "16px",
                    color: "#1a1a1a",
                  }}
                >
                  💭 شاید این حس‌ها برات آشنا باشه
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {content.concerns.map((concern, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "12px 16px",
                        background: "#fff",
                        borderRadius: "10px",
                        borderRight: "3px solid #7c3aed",
                        color: "#444",
                        fontSize: "14.5px",
                        lineHeight: 1.9,
                      }}
                    >
                      {concern}
                    </div>
                  ))}
                </div>
                <p
                  style={{
                    marginTop: "16px",
                    marginBottom: 0,
                    color: "#0066cc",
                    fontWeight: 600,
                    fontSize: "14.5px",
                  }}
                >
                  🌱 اگه هر کدوم از اینا برات آشناست، بدون تنها نیستی. با تمرین و تکرار، همه چی درست می‌شه.
                </p>
              </div>
            )}

            {/* ─── بخش PDF (سوال و پاسخ) ─── */}
{file.viewUrl && (
  <div style={{ marginTop: "32px" }}>
    <h2
      style={{
        fontSize: "20px",
        marginBottom: "16px",
        color: "#1a1a1a",
      }}
    >
      📄 مشاهده {file.answerUrl ? "سوال و پاسخ" : "فایل"}
    </h2>
    <ProtectedPdfSection
  questionUrl={file.viewUrl}
  answerUrl={file.answerUrl}
  fileTitle={file.title}
/>
  </div>
)}

{/* ─── دکمه‌های دانلود ─── */}
<div style={{ marginTop: "24px" }}>
  <ProtectedDownloadButtons
    downloadUrl={file.downloadUrl}
    viewUrl={undefined}
    downloadName={file.downloadName}
    fileTitle={file.title}
    fileType={file.type}
  />
</div>
          </div>

          <CommentSection fileSlug={file.slug} />
        </div>
      </main>

      {related.length > 0 && (
        <section className="section" style={{ background: "#f8f9fa" }}>
          <div className="container">
            <h2
              style={{
                fontSize: "22px",
                marginBottom: "20px",
                textAlign: "center",
              }}
            >
              {file.type}های مرتبط
            </h2>
            <div className="cards-grid">
              {related.map((f) => (
                <FileCard key={f.slug} file={f} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}