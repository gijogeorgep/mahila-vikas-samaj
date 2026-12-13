import { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
} from "lucide-react";
import { MaskedReveal, FadeUp, EditorialRule } from "./MotionPrimitives";

const CONTACT_EMAIL = "mahilavikassamaj@gmail.com";
const CONTACT_PHONE = "+91 9567866487";
const WHATSAPP_NUMBER = "9567866487";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    subject: "General Inquiry",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status) setStatus("");
  };

  const buildMessageText = () => {
    return [
      `Hello Mahila Vikas Samaj,`,
      ``,
      `Name: ${formData.name.trim()}`,
      `Phone / Email: ${formData.contact.trim()}`,
      `Subject: ${formData.subject}`,
      ``,
      `${formData.message.trim()}`,
    ].join("\n");
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      buildMessageText()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("whatsapp");
  };

  const handleEmailSend = () => {
    if (!formData.name.trim() || !formData.message.trim()) return;
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `${formData.subject} — ${formData.name.trim()}`
    )}&body=${encodeURIComponent(buildMessageText())}`;
    window.location.href = mailtoUrl;
    setStatus("email");
  };

  const inputClass =
    "w-full rounded-sm border border-[#d6d3c8] bg-[#fafaf7] px-4 py-2.5 text-sm text-[#1f2421] placeholder:text-[#7a827c] focus:outline-none focus:border-[#1b4332] focus:ring-1 focus:ring-[#1b4332] transition-colors";

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-[#fafaf7] border-t border-[#dedcd3] text-[#1f2421] relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#2d6a4f] font-medium block mb-4">
                Get in Touch
              </span>
            </FadeUp>

            <MaskedReveal
              as="h2"
              className="font-serif-editorial text-4xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.12]"
            >
              Contact Us
            </MaskedReveal>

            <EditorialRule className="bg-[#dedcd3] my-6" />

            <FadeUp delay={0.08}>
              <p className="text-[#3a423d] text-base leading-[1.8] mb-8">
                Reach out to Mahila Vikas Samaj for partnerships, academic
                fieldwork collaborations, SHG support, or programme inquiries.
              </p>
            </FadeUp>

            {/* Contact Info Rows */}
            <div className="divide-y divide-[#dedcd3] border-y border-[#dedcd3]">
              <FadeUp delay={0.12} className="flex items-start gap-4 py-4">
                <div className="w-9 h-9 rounded-sm bg-[#eef3ef] text-[#1b4332] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={17} strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#535c56] font-medium mb-1">
                    Office Address
                  </p>
                  <p className="text-sm md:text-[15px] text-[#1f2421] leading-relaxed">
                    Bld No 21/396 D near Mission School, Thripunithara,
                    Ernakulam, Kerala
                  </p>
                </div>
              </FadeUp>

              <FadeUp delay={0.16} className="flex items-start gap-4 py-4">
                <div className="w-9 h-9 rounded-sm bg-[#eef3ef] text-[#1b4332] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone size={17} strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#535c56] font-medium mb-1">
                    Phone
                  </p>
                  <a
                    href={`tel:+91${WHATSAPP_NUMBER}`}
                    className="text-sm md:text-[15px] text-[#1f2421] hover:text-[#1b4332] font-medium transition-colors"
                  >
                    {CONTACT_PHONE}
                  </a>
                </div>
              </FadeUp>

              <FadeUp delay={0.2} className="flex items-start gap-4 py-4">
                <div className="w-9 h-9 rounded-sm bg-[#eef3ef] text-[#1b4332] flex items-center justify-center shrink-0 mt-0.5">
                  <Mail size={17} strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#535c56] font-medium mb-1">
                    Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm md:text-[15px] text-[#1f2421] hover:text-[#1b4332] font-medium transition-colors break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </FadeUp>
            </div>

            <FadeUp delay={0.24} className="mt-7">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hello! I would like to know more about Mahila Vikas Samaj and its initiatives."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#1b4332] hover:bg-[#143326] text-[#fafaf7] px-6 py-3 rounded-sm text-sm font-medium transition-colors"
              >
                <MessageCircle size={17} strokeWidth={1.75} />
                Chat on WhatsApp
              </a>
            </FadeUp>
          </div>

          {/* Right Column: Quick Inquiry Form */}
          <FadeUp delay={0.12} className="lg:col-span-7">
            <div className="bg-[#f2f1ec] border border-[#dedcd3] rounded-sm p-6 sm:p-8 md:p-10">
              <h3 className="font-serif-editorial text-2xl md:text-3xl font-medium text-[#1b4332] mb-2">
                Send a Message
              </h3>
              <p className="text-sm text-[#535c56] mb-7">
                Fill in your details below and reach our team instantly via
                WhatsApp or Email.
              </p>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] uppercase tracking-[0.14em] text-[#3a423d] font-medium mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block text-[11px] uppercase tracking-[0.14em] text-[#3a423d] font-medium mb-1.5"
                    >
                      Phone or Email *
                    </label>
                    <input
                      id="contact-info"
                      name="contact"
                      type="text"
                      required
                      value={formData.contact}
                      onChange={handleChange}
                      placeholder="+91... or email"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] uppercase tracking-[0.14em] text-[#3a423d] font-medium mb-1.5"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Women Enterprise & SHG Support">
                      Women Enterprise &amp; SHG Support
                    </option>
                    <option value="MSW Internship & Fieldwork">
                      MSW Internship &amp; Fieldwork
                    </option>
                    <option value="Panchayat / Institutional Collaboration">
                      Panchayat / Institutional Collaboration
                    </option>
                    <option value="Donation & Support">
                      Donation &amp; Support
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] uppercase tracking-[0.14em] text-[#3a423d] font-medium mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#1b4332] hover:bg-[#143326] text-[#fafaf7] px-6 py-3 rounded-sm text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Send size={15} strokeWidth={1.75} />
                    Send via WhatsApp
                  </button>

                  <button
                    type="button"
                    onClick={handleEmailSend}
                    className="inline-flex items-center justify-center gap-2 border border-[#1b4332] text-[#1b4332] hover:bg-[#1b4332] hover:text-[#fafaf7] px-6 py-3 rounded-sm text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Mail size={15} strokeWidth={1.75} />
                    Send via Email
                  </button>
                </div>

                {status && (
                  <p className="flex items-center gap-2 text-xs text-[#2d6a4f] font-medium pt-1">
                    <CheckCircle2 size={15} />
                    {status === "whatsapp"
                      ? "Opening WhatsApp with your message ready to send."
                      : "Opening your email app with your message ready to send."}
                  </p>
                )}
              </form>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
