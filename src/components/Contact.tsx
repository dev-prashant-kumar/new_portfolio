"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { useState } from "react";
import { toast } from "react-hot-toast";

const popHover = {
  scale: 1.08,
  y: -10,
  transition: {
    type: "spring" as const,
    stiffness: 400,
    damping: 10,
  },
};

const contact = {
  phone: "+91 7500670305",
  email: "dev.prashantkumar7@gmail.com",
  address: "Uttarakhand, India",
};

const socialLinks = [
  { href: `mailto:${contact.email}`, label: "Email", icon: Mail },
  { href: `tel:${contact.phone.replace(/\s/g, "")}`, label: "Phone", icon: Phone },
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const toastId = toast.loading("Sending message...");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) throw new Error();

      toast.success("Message sent successfully 🚀", { id: toastId });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      toast.error("Failed to send message ❌", { id: toastId });
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto">

        {/* Heading */}
        <motion.h2
          className="text-4xl sm:text-5xl font-bold gradient-text mb-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Contact
        </motion.h2>

        <motion.p
          className="text-blue-800/80 text-lg mb-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Feel free to reach out for opportunities or collaborations.
        </motion.p>

        {/* Contact Info */}
        <motion.div
          className="glass-card rounded-2xl p-8 mb-10 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-wrap justify-center gap-6 text-blue-900/80">
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex gap-2">
              <Phone className="text-blue-500" /> {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="flex gap-2">
              <Mail className="text-cyan-500" /> {contact.email}
            </a>
            <div className="flex gap-2">
              <MapPin className="text-indigo-500" /> {contact.address}
            </div>
          </div>

          <div className="flex justify-center gap-4">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={popHover}
                className="p-3 rounded-full glass-card"
              >
                <link.icon />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="glass-card rounded-2xl p-8 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
           className="w-full px-4 py-3 rounded-xl bg-white/40 backdrop-blur-sm border border-blue-200/50 text-blue-900 placeholder-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-shadow"

          />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/40 backdrop-blur-sm border border-blue-200/50 text-blue-900 placeholder-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-shadow"

          />

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your message"
            required
            rows={4}
            className="w-full px-4 py-3 rounded-xl bg-white/40 backdrop-blur-sm border border-blue-200/50 text-blue-900 placeholder-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-shadow resize-none"

          />

          <div className="flex justify-center">
            <MagneticButton type="submit" className="rounded-full px-8 py-4 font-bold bg-gradient-to-r from-blue-500 via-blue-600 to-cyan-500 text-white cursor-pointer inline-flex items-center gap-2 shadow-glow-blue"
>
              <Send size={18} /> Send Message
            </MagneticButton>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
