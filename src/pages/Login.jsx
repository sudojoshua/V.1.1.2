import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import axiosClient from "../api/axiosClient";
import useAuth from "../hooks/useAuth";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axiosClient.post("/login", form);
      console.log('Login response:', res.data);
      
      if (res.data?.success) {
        login(res.data.token, res.data.user);
        // Add a small delay to ensure state is updated
        setTimeout(() => {
          navigate("/dashboard");
        }, 100);
      } else {
        setError(res.data?.message || "Login failed");
      }
    } catch (err) {
      console.error('Login error:', err);
      const errorMsg = err.response?.data?.message || err.message || "Network error";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-md bg-white rounded-lg shadow-lg p-6"
      >
        <h2 className="text-2xl font-bold mb-4">Login</h2>

        <form onSubmit={handleSubmit}>
          <Input label="Username" name="username" value={form.username} onChange={handleChange} />
          <Input label="Password" type="password" name="password" value={form.password} onChange={handleChange} />

          {error && <div className="text-red-600 mb-3">{error}</div>}

          <Button type="submit">{loading ? "Signing in..." : "Sign in"}</Button>
        </form>

        <p className="mt-4 text-sm">
          Don't have an account? <Link to="/signup" className="text-indigo-600">Create one</Link>
        </p>
      </Motion.div>
    </div>
  );
}
