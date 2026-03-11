import { loginAction } from '@/service/action';

export default function LoginPage() {
  return (
    <div className="max-w-sm mx-auto border p-5 mt-10">
      <h1 className="text-2xl font-bold mb-4">Login</h1>

      <form action={loginAction} className="space-y-3">
        <input
          type="text"
          name="username"
          placeholder="Username"
          className="w-full border px-3 py-2"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border px-3 py-2"
          required
        />

        <button className="w-full border px-3 py-2">Login</button>
      </form>
    </div>
  );
}
