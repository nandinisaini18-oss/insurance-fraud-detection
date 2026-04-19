import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
const [form, setForm] = useState({
username: "",
password: "",
});

const [error, setError] = useState("");
const [loading, setLoading] = useState(false);
const navigate = useNavigate();

const handleChange = (e) => {
setForm({ ...form, [e.target.name]: e.target.value });
};

const handleRegister = async (e) => {
e.preventDefault();
setError("");
setLoading(true);

try {
  const res = await fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(form),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.msg || "Registration failed");
  }

navigate("/");
window.location.reload();
} catch (err: any) {
  setError(err.message || "Something went wrong");
} finally {
  setLoading(false);
}


};

return ( <div className="min-h-screen flex items-center justify-center px-6"> <form onSubmit={handleRegister} className="w-full max-w-md p-8 rounded-2xl border shadow-lg">

    <h2 className="text-2xl font-bold mb-6 text-center">
      Register  to FraudShield
    </h2>

    {error && (
      <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
    )}

  <input
    name="username"
    placeholder="Username"
    value={form.username}
    onChange={handleChange}
    required
    className="w-full mb-4 p-3 rounded-lg border 
    bg-white dark:bg-[hsl(230,15%,12%)]
    text-black dark:text-white
    placeholder-gray-500 dark:placeholder-gray-400
    border-gray-300 dark:border-white/10
    outline-none focus:ring-2 focus:ring-primary"
  />

  <input
    name="password"
    type="password"
    placeholder="Password"
    value={form.password}
    onChange={handleChange}
    required
    className="w-full mb-6 p-3 rounded-lg border 
    bg-white dark:bg-[hsl(230,15%,12%)]
    text-black dark:text-white
    placeholder-gray-500 dark:placeholder-gray-400
    border-gray-300 dark:border-white/10
    outline-none focus:ring-2 focus:ring-primary"
  />

    <button
      type="submit"
      disabled={loading}
      className="w-full py-3 rounded-lg bg-primary text-white"
    >
      {loading ? "Registering..." : "Register"}
    </button>
    <p className="text-sm mt-5 text-center text-gray-600 dark:text-gray-400">
      Already have an account?{" "}
      <span
        className="text-primary cursor-pointer hover:underline"
        onClick={() => navigate("/login")}
      >
        Login
  </span>
</p>
  </form>
</div>


);
}
