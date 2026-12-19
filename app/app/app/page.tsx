import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-3xl font-bold">School-App</h1>
      <p className="text-slate-600 mt-2 max-w-md">
        Role-based portal for administrators, teachers, students, and parents.
      </p>
      <Link
        href="/login"
        className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-white font-medium hover:bg-blue-700"
      >
        Go to Login
      </Link>
    </main>
  );
}
