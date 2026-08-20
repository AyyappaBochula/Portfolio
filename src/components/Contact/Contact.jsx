

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmail = async (e) => {
  e.preventDefault();

  setLoading(true);
  setSuccess("");

  try {
    const result = await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
      },
      {
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      }
    );

    console.log("EmailJS Success:", result);

    setSuccess("Message sent successfully!");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  } catch (error) {
    console.error("EmailJS Error:", error);

    setSuccess(
      `Error: ${error.text || error.message || "Failed to send message"}`
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <section id="contact" className="scroll-mt-28 py-20">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex px-4 py-2 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300 text-sm font-semibold">
            CONTACT
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6">
            Let's Work{" "}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              Together
            </span>
          </h2>

          <p className="max-w-2xl mx-auto mt-5 text-slate-600 dark:text-slate-400 leading-8">
            I'm actively looking for Full Stack Developer opportunities.
            Feel free to reach out for jobs, internships or collaborations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">

          {/* Left Side */}
          <div className="lg:col-span-2 space-y-5">

            <div className="rounded-3xl p-7 bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow-xl">
              <h3 className="text-2xl font-bold">Open to Work 🚀</h3>
              <p className="mt-3 text-white/90 leading-7">
                Available for React, Django & Python Developer roles.
              </p>

              <div className="flex gap-3 mt-6">
                <a
                  href="https://github.com/ayyappabochula"
                  target="_blank"
                  className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center hover:bg-white/30 transition"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://linkedin.com/in/YOUR_LINKEDIN"
                  target="_blank"
                  className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center hover:bg-white/30 transition"
                >
                  <FaLinkedin />
                </a>
              </div>
            </div>

            <InfoCard
              icon={<FaEnvelope />}
              title="Email"
              value="ayyappabochula43@gmail.com"
            />

            <InfoCard
              icon={<FaPhoneAlt />}
              title="Phone"
              value="+91 91829 23339"
            />

            <InfoCard
              icon={<FaMapMarkerAlt />}
              title="Location"
              value="SR Nagar, Hyderabad"
            />
          </div>

          {/* Right Side */}
          <div className="lg:col-span-3 rounded-3xl border border-slate-200 bg-white shadow-xl p-8 dark:bg-white/5 dark:border-white/10">

            <h3 className="text-2xl font-bold mb-2">
              Send Me a Message
            </h3>

            <p className="text-slate-500 dark:text-slate-400 mb-8">
              Fill out the form below and I'll receive your message directly in my Gmail.
            </p>

            <form onSubmit={sendEmail} className="space-y-5">

              <div className="grid md:grid-cols-2 gap-5">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="rounded-2xl px-5 py-4 border border-slate-200 bg-slate-50 dark:bg-white/5 dark:border-white/10 outline-none focus:border-violet-500"
                />

                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="rounded-2xl px-5 py-4 border border-slate-200 bg-slate-50 dark:bg-white/5 dark:border-white/10 outline-none focus:border-violet-500"
                />
              </div>

              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                className="w-full rounded-2xl px-5 py-4 border border-slate-200 bg-slate-50 dark:bg-white/5 dark:border-white/10 outline-none focus:border-violet-500"
              />

              <textarea
                name="message"
                rows="6"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
                className="w-full rounded-2xl px-5 py-4 border border-slate-200 bg-slate-50 dark:bg-white/5 dark:border-white/10 outline-none focus:border-violet-500 resize-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl py-4 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-xl transition"
              >
                <FaPaperPlane />
                {loading ? "Sending..." : "Send Message"}
              </button>

              {success && (
                <p className="text-center text-green-600 dark:text-green-400 font-medium">
                  {success}
                </p>
              )}

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 dark:bg-white/5 dark:border-white/10">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-500/10 text-violet-600 flex items-center justify-center text-lg">
          {icon}
        </div>

        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h4 className="font-semibold">{value}</h4>
        </div>
      </div>
    </div>
  );
}