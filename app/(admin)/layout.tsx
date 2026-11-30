
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/SignOutButton";

export const instant = false;

export const metadata: Metadata = {
  title: "Manage Meetings",
  description: "Manage sacrament meeting schedules and details.",
};

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <>
      <div className="flex justify-end p-4">
        <SignOutButton />
      </div>
      {children}
    </>
  );
}
