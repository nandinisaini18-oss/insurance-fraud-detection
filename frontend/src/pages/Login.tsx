import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
const [form, setForm] = useState({
username: "",
password: "",
});

const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const navigate = useNavigate();

const handleChange = (e) => {
setForm({ ...form, [e.target.name]: e.target.value });
};

const handleLogin = async (e) => {
e.preventDefault();
setLoading(true);
setError("");

try {
  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(form),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.msg || "Login failed");
  }

  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify({ username: form.username }));

  navigate("/");
  window.location.reload(); // ensures ProtectedRoute re-checks
} catch (err: any) {
  setError(err.message || "Something went wrong");
} finally {
  setLoading(false);
}

};

return ( <div className="min-h-screen flex items-center justify-center px-6"> <form onSubmit={handleLogin} className="w-full max-w-md p-8 rounded-2xl border shadow-lg">

    <h2 className="text-2xl font-bold mb-6 text-center">
      Login to FraudShield
    </h2>

    {error && (
      <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
    )}

<input name="username" placeholder="Username" value={form.username} onChange={handleChange} required className="w-full mb-4 p-3 rounded-lg border bg-white dark:bg-[hsl(230,15%,12%)] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-white/10 outline-none focus:ring-2 focus:ring-primary" /> <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required className="w-full mb-6 p-3 rounded-lg border bg-white dark:bg-[hsl(230,15%,12%)] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-white/10 outline-none focus:ring-2 focus:ring-primary" />

    <button
      type="submit"
      disabled={loading}
      className="w-full py-3 rounded-lg bg-primary text-white"
    >
      {loading ? "Logging in..." : "Login"}
    </button>
    <p className="text-sm mt-5 text-center text-gray-600 dark:text-gray-400">
      Don’t have an account?{" "}
      <span
        className="text-primary cursor-pointer hover:underline"
        onClick={() => navigate("/register")}
      >
        Register
  </span>
</p>
  </form>
</div>

);
}
