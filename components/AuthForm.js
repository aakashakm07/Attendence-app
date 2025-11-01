"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AuthForm({ type }) {
  const router = useRouter()
  const [form, setForm] = useState({ email: "", password: "" })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (type === "login") {
      if (form.email && form.password) router.push("/dashboard")
    } else {
      alert("Registered successfully! Please login.")
      router.push("/login")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-24  mb-8 bg-white p-6 shadow rounded">
      <h2 className="text-2xl font-bold mb-4">{type === "login" ? "Login" : "Register"}</h2>
      <input type="email" placeholder="Email" className="w-full mb-3 p-2 border rounded"
        onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      <input type="password" placeholder="Password" className="w-full mb-3 p-2 border rounded"
        onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
        {type === "login" ? "Login" : "Register"}
      </button>
    </form>
  )
}
