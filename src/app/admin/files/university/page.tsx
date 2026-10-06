import AdminFilesManager from "@/components/AdminFilesManager";

export default function AdminFilesUniversityPage() {
  return (
    <AdminFilesManager
      filterBy={{
        level: "دانشگاهی",
        title: "مدیریت فایل‌های دانشگاهی",
        description: "جزوه، کتاب و منابع دانشگاهی",
        icon: "🎓",
        gradient: "linear-gradient(135deg, #2563eb, #7c3aed)",
      }}
    />
  );
}