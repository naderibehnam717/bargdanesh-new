import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { logActivity } from "@/lib/activity-log";
import { Resend } from "resend";

export const dynamic = "force-dynamic";

const resend = new Resend(process.env.RESEND_API_KEY);

async function checkAdmin() {
  const session = await auth();
  if (!session?.user) return null;
  if ((session.user as { role?: string }).role !== "admin") return null;
  return (session.user as { id?: string }).id || null;
}

export async function POST(request: Request) {
  const adminId = await checkAdmin();
  if (!adminId) {
    return NextResponse.json({ error: "دسترسی ندارید" }, { status: 403 });
  }

  const body = await request.json();
  const { userId, subject, content } = body;

  if (!userId || !subject || !content) {
    return NextResponse.json(
      { error: "کاربر، موضوع و متن الزامی هستند" },
      { status: 400 }
    );
  }

  // ─── پیدا کردن کاربر ───
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, name: true },
  });

  if (!user) {
    return NextResponse.json({ error: "کاربر یافت نشد" }, { status: 404 });
  }

  // ─── بررسی ایمیل ───
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!user.email || !emailRegex.test(user.email)) {
    return NextResponse.json(
      { error: "ایمیل این کاربر معتبر نیست" },
      { status: 400 }
    );
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "برگ دانش <noreply@bargdanesh.ir>",
      to: user.email,
      replyTo: "support@bargdanesh.ir",
      subject,
      html: `
        <div dir="rtl" style="font-family: Tahoma, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f9fa;">
          <div style="background: #fff; padding: 32px; border-radius: 12px; border: 1px solid #e5e5e5;">
            <div style="text-align: center; margin-bottom: 24px;">
              <div style="font-size: 42px; margin-bottom: 8px;">📚</div>
              <h1 style="color: #0066cc; font-size: 22px; margin: 0;">برگ دانش</h1>
              <p style="color: #666; font-size: 13px; margin: 4px 0 0;">دانش، یک برگ فاصله دارد</p>
            </div>
            <hr style="border: none; border-top: 2px solid #f0f0f0; margin: 20px 0;">
            ${
              user.name
                ? `<p style="color: #444; font-size: 15px;">سلام ${user.name} عزیز،</p>`
                : `<p style="color: #444; font-size: 15px;">سلام،</p>`
            }
            <div style="color: #444; font-size: 14px; line-height: 2; margin: 16px 0;">
              ${content.replace(/\n/g, "<br>")}
            </div>
            <hr style="border: none; border-top: 1px solid #f0f0f0; margin: 24px 0;">
            <div style="text-align: center;">
              <a href="https://www.bargdanesh.ir" style="display: inline-block; background: #0066cc; color: #fff; padding: 12px 32px; border-radius: 10px; text-decoration: none; font-weight: 700; font-size: 14px;">
                🚀 بازگشت به برگ دانش
              </a>
            </div>
            <p style="color: #999; font-size: 11px; text-align: center; margin: 24px 0 0;">
              این ایمیل از طرف برگ دانش ارسال شده است.
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "خطا در ارسال ایمیل" },
        { status: 500 }
      );
    }

    // ─── ثبت فعالیت ───
    await logActivity({
      adminId,
      action: "send_email",
      entityType: "Email",
      entityId: user.id,
      details: {
        subject,
        recipient: user.email,
        recipientName: user.name,
        type: "single",
      },
    });

    return NextResponse.json({
      message: "ایمیل با موفقیت ارسال شد",
      id: data?.id,
    });
  } catch (error) {
    console.error("Send email error:", error);
    return NextResponse.json({ error: "خطا در ارسال ایمیل" }, { status: 500 });
  }
}