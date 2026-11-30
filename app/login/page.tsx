import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-emerald-900">
        Bishopric Login
      </h1>
      <p className="mb-6 mt-2 text-gray-600">
        Sign in to manage sacrament meeting schedules and details.
      </p>
      <LoginForm />
    </div>
  );
}
