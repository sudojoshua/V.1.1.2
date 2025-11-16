import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import axiosClient from "../api/axiosClient";
import useAuth from "../hooks/useAuth";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Signup() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ username: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) return setError("Passwords do not match");

    setLoading(true);
    try {
      const res = await axiosClient.post("/signup", { username: form.username, password: form.password });
      console.log('Signup response:', res.data);
      
      if (res.data?.success) {
        login(res.data.token, res.data.user);
        // Add a small delay to ensure state is updated
        setTimeout(() => {
          navigate("/dashboard");
        }, 100);
      } else {
        setError(res.data?.message || "Signup failed");
      }
    } catch (err) {
      console.error('Signup error:', err);
      const errorMsg = err.response?.data?.message || err.message || "Network error";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-md bg-white rounded-lg shadow-lg p-6"
      >
        <h2 className="text-2xl font-bold mb-4">Create account</h2>

        <form onSubmit={handleSubmit}>
          <Input label="Username" name="username" value={form.username} onChange={handleChange} />
          <Input label="Password" type="password" name="password" value={form.password} onChange={handleChange} />
          <Input label="Confirm Password" type="password" name="confirm" value={form.confirm} onChange={handleChange} />

          {error && <div className="text-red-600 mb-3">{error}</div>}

          <Button type="submit">{loading ? "Creating..." : "Create account"}</Button>
        </form>

        <p className="mt-4 text-sm">
          Already have an account? <Link to="/login" className="text-indigo-600">Sign in</Link>
        </p>
      </Motion.div>
    </div>
  );
}
