import AdminFilesManager from "@/components/AdminFilesManager";

export default function AdminFilesBooksPage() {
  return (
    <AdminFilesManager
      filterBy={{
        level: "غیر درسی",
        title: "مدیریت کتاب‌های غیر درسی",
        description: "کتاب، رمان و داستان",
        icon: "📖",
        gradient: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
      }}
    />
  );
}