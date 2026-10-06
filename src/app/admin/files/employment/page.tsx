import AdminFilesManager from "@/components/AdminFilesManager";

export default function AdminFilesEmploymentPage() {
  return (
    <AdminFilesManager
      filterBy={{
        level: "استخدامی",
        title: "مدیریت منابع استخدامی",
        description: "جزوه، نمونه سوال و کتاب استخدامی",
        icon: "💼",
        gradient: "linear-gradient(135deg, #e11d48, #be123c)",
      }}
    />
  );
}