import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

async function fetchCourses(accessToken: string) {
  const res = await fetch("https://classroom.googleapis.com/v1/courses", {
    headers: { Authorization: `Bearer ${accessToken}` },
    // Revalidate on demand; for SSR keep it dynamic
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch courses: ${res.status} ${text}`);
  }

  return res.json();
}

export default async function ClassroomPage() {
  const session = await getServerSession(authOptions);

  if (!session || !("accessToken" in session) || !session.accessToken) {
    // middleware should protect this route, but double-check
    return (
      <main className="p-6">
        <h1 className="text-2xl font-semibold">Unauthorized</h1>
        <p className="text-gray-500 mt-2">Please sign in to continue.</p>
      </main>
    );
  }

  let courses: any = null;
  let error: string | null = null;
  try {
    courses = await fetchCourses(session.accessToken as string);
  } catch (e: any) {
    error = e?.message ?? "Unknown error";
  }

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-semibold">Google Classroom Courses</h1>
      <p className="text-sm text-gray-500 mt-1">
        This page fetches data from the Google Classroom API using your Google account.
      </p>

      {error ? (
        <div className="mt-6 rounded-md border border-red-200 bg-red-50 p-4 text-red-700">
          <p className="font-medium">Error</p>
          <pre className="mt-1 whitespace-pre-wrap break-words text-sm">{error}</pre>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {Array.isArray(courses?.courses) && courses.courses.length > 0 ? (
            courses.courses.map((c: any) => (
              <div
                key={c.id}
                className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
              >
                <p className="font-medium">{c.name}</p>
                <p className="text-sm text-gray-500">{c.section}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-600">No courses found.</p>
          )}
        </div>
      )}
    </main>
  );
}
