"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { portfolioData } from "@/config/portfolio-data";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from "@/.env-variables";
import { useLanguage } from "@/components/LanguageProvider";

export default function Contact() {
  const { t } = useLanguage();
  const contact = t?.contact || portfolioData.contact;
  const form = contact.form || {
    nameLabel: "Your Name",
    namePlaceholder: "John Doe",
    emailLabel: "Email Address",
    emailPlaceholder: "john@example.com",
    subjectLabel: "Subject",
    subjectPlaceholder: "Project Inquiry",
    messageLabel: "Message",
    messagePlaceholder: "Tell me about your project...",
    sendButton: "Send Message",
    sendingButton: "Sending...",
    successMessage: "Thank you! Your message has been sent successfully.",
    errorMessage: "Oops! Something went wrong. Please try again later.",
    emailJsErrorMessage: "Oops! {0}. Please check your credentials."
  };
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsLoading(true);

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      toast.success(form.successMessage || "Thank you! Your message has been sent successfully.");
      formRef.current.reset();
    } catch (error: unknown) {
      console.error("EmailJS Error:", error);
      let message = "Something went wrong";
      if (error instanceof Error) {
        message = error.message;
      } else if (typeof error === "object" && error !== null) {
        const errObj = error as Record<string, unknown>;
        if (typeof errObj.text === "string") {
          message = errObj.text;
        }
      }
      toast.error(form.emailJsErrorMessage?.replace("{0}", message) || `Oops! ${message}. Please check your credentials.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-6">{contact.title || "Let’s connect"}</h2>
              <p className="text-muted text-lg mb-10">
                {contact.description || "Have a project in mind or just want to say hi? Feel free to reach out. I’m always open to discussing new opportunities and collaborations."}
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted uppercase tracking-wider">{contact.email || "Email"}</p>
                    <p className="text-lg font-bold">{contact.emailValue || portfolioData.contact.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted uppercase tracking-wider">{contact.phone || "Phone"}</p>
                    <p className="text-lg font-bold">{contact.phoneValue || portfolioData.contact.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted uppercase tracking-wider">{contact.location || "Location"}</p>
                    <p className="text-lg font-bold">{contact.locationValue || portfolioData.contact.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-10 rounded-3xl bg-secondary/50 border border-border shadow-2xl"
            >
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold">{form.nameLabel}</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder={form.namePlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold">{form.emailLabel}</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder={form.emailPlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-semibold">{form.subjectLabel}</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    placeholder={form.subjectPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold">{form.messageLabel}</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder={form.messagePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 rounded-xl btn-gradient text-lg font-bold flex items-center justify-center gap-2 group shadow-lg shadow-violet-500/20 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      {form.sendingButton}
                    </>
                  ) : (
                    <>
                      {form.sendButton}
                      <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
