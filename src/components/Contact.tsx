import React, { useState } from "react";
import { motion } from "framer-motion";

interface HomeProps {
  id: string;
}

const Contact: React.FC<HomeProps> = ({ id }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const BOT_TOKEN = "8270164507:AAEA8V86Ea6G9_knb9qsSEAiqqdubvuTwC8";
    const CHAT_ID = "6472859673";    
    const text = `
🆕 Yangi xabar!

👤 Ism: ${form.name}
📧 Email: ${form.email}
💬 Xabar: ${form.message}
    `;

    try {
      setLoading(true);

      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: text,
        }),
      });

      alert("Xabar yuborildi 🚀");
      setForm({
        name: "",
        email: "",
        message: "",
      });

    } catch (error) {
      alert("Xatolik yuz berdi ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id={id}
      className="min-h-screen flex items-center justify-center bg-[#0f172a] px-4"
    >
      <motion.div initial={{ y: 100, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="w-full max-w-lg bg-[#111827] border border-green-500/20 rounded-2xl p-8 shadow-[0_0_40px_rgba(34,197,94,0.15)]">
        <h1 className="text-3xl font-bold text-center mb-6 text-white">
          Contact Me
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input type="text" name="name" placeholder="Ismingiz" value={form.name} onChange={handleChange} className="bg-transparent border border-gray-600 text-white p-3 rounded-lg focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400" required/>
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="bg-transparent border border-gray-600 text-white p-3 rounded-lg focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400" required/>
          <textarea name="message" placeholder="Xabaringiz..." value={form.message} onChange={handleChange} className="bg-transparent border border-gray-600 text-white p-3 rounded-lg h-32 resize-none focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400" required/>
          <button type="submit" disabled={loading} className="bg-green-500 text-black font-semibold p-3 rounded-lg hover:bg-green-400 transition duration-200 shadow-lg shadow-green-500/20 disabled:opacity-50">
            {loading ? "Yuborilmoqda..." : "Yuborish"}
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;