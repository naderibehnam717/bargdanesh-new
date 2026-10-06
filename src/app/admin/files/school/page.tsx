import AdminFilesManager from "@/components/AdminFilesManager";

export default function AdminFilesSchoolPage() {
  return (
    <AdminFilesManager
      filterBy={{
        level: "مدرسه ای",
        title: "مدیریت فایل‌های مدرسه‌ای",
        description: "جزوه، کتاب و نمونه سوال مدرسه",
        icon: "🏫",
        gradient: "linear-gradient(135deg, #10b981, #059669)",
      }}
    />
  );
}