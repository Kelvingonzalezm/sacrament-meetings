
import { connection } from "next/server";
import Link from "next/link";
import { getMeetings } from "@/lib/meetings-db";

export const instant = false;

function getDateKey(date: Date | string): string {
  if (date instanceof Date) {
    return date.toISOString().slice(0, 10);
  }

  return String(date).slice(0, 10);
}

export default async function CurrentMeetingPage() {
  await connection();

  const meetings = await getMeetings();

  const today = new Date();
  const todayDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const upcomingMeeting = meetings
    .filter((meeting) => getDateKey(meeting.date) >= todayDate)
    .sort((a, b) =>
      getDateKey(a.date).localeCompare(getDateKey(b.date)),
    )[0];

  if (!upcomingMeeting) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12">
        <h1 className="text-3xl font-bold">Current Meeting</h1>

        <p className="mt-4 text-gray-600">
          No upcoming sacrament meeting scheduled.
        </p>

        <Link
          href="/meetings"
          className="mt-6 inline-block font-semibold text-blue-700 hover:underline"
        >
          View all meetings
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Current Meeting</h1>

      <p className="mt-2 text-gray-600">
        The next scheduled sacrament meeting.
      </p>

      <Link
        href={`/meetings/${upcomingMeeting.id}`}
        className="mt-6 inline-block font-semibold text-blue-700 hover:underline"
      >
        View Meeting Details
      </Link>
    </main>
  );
}
