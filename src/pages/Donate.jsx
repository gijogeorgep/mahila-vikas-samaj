import { useState } from "react";
import { Check, Copy, Heart, IndianRupee, Landmark, QrCode } from "lucide-react";
import {
  MaskedReveal,
  FadeUp,
  EditorialRule,
} from "../components/MotionPrimitives";

const upiId = "9847303256@cnrb";
const payeeName = "MAHILA VIKAS SAMAJ";
const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&cu=INR`;

const Donate = () => {
  const [copied, setCopied] = useState(false);

  const copyUpiId = async () => {
    try {
      await navigator.clipboard.writeText(upiId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="bg-[#fafaf7] text-[#1f2421] overflow-hidden">
      <section className="py-14 md:py-24 border-b border-[#dedcd3]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start lg:items-center">
          {/* Left Copy & Actions */}
          <div className="lg:col-span-6 max-w-2xl">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#2d6a4f] font-medium mb-5">
                <Heart size={14} strokeWidth={1.75} />
                Support our work
              </span>
            </FadeUp>

            <MaskedReveal
              as="h1"
              className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#1b4332]"
            >
              Donate to Mahila Vikas Samaj
            </MaskedReveal>

            <EditorialRule className="bg-[#dedcd3] my-6" />

            <FadeUp delay={0.1}>
              <p className="text-base md:text-xl text-[#3a423d] leading-[1.75] mb-9">
                Your contribution helps us continue grassroots programmes for
                women entrepreneurship, livelihood training, and community-led
                development across Kerala.
              </p>
            </FadeUp>

            <FadeUp delay={0.16} className="flex flex-wrap gap-3 sm:gap-4">
              <a
                href={upiLink}
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#1b4332] px-7 py-3.5 text-sm font-medium tracking-[0.02em] text-[#fafaf7] hover:bg-[#143326] transition-colors duration-200"
              >
                <IndianRupee size={16} strokeWidth={1.75} />
                Pay with UPI
              </a>
              <button
                type="button"
                onClick={copyUpiId}
                className="inline-flex items-center gap-2.5 rounded-sm border border-[#1b4332]/30 bg-[#fafaf7] px-7 py-3.5 text-sm font-medium tracking-[0.02em] text-[#1b4332] hover:bg-[#eef3ef] transition-colors duration-200"
              >
                {copied ? (
                  <Check size={16} strokeWidth={1.75} />
                ) : (
                  <Copy size={16} strokeWidth={1.75} />
                )}
                {copied ? "Copied" : "Copy UPI ID"}
              </button>
            </FadeUp>
          </div>

          {/* Right QR & UPI Details Card */}
          <FadeUp delay={0.12} className="lg:col-span-6 w-full max-w-[460px] mx-auto lg:ml-auto lg:mr-0">
            <div className="bg-[#fafaf7] border border-[#dedcd3] rounded-sm p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#dedcd3]">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#2d6a4f] mb-1">
                    UPI QR
                  </p>
                  <h2 className="text-xl sm:text-2xl font-medium text-[#1f2421]">
                    Scan to Donate
                  </h2>
                </div>
                <div className="w-10 h-10 rounded-sm border border-[#dedcd3] bg-[#f2f1ec] text-[#1b4332] flex items-center justify-center shrink-0">
                  <QrCode size={18} strokeWidth={1.75} />
                </div>
              </div>

              <div className="bg-white border border-[#dedcd3] rounded-sm p-3">
                <img
                  src="/donation-qr.png"
                  alt="UPI QR code for Mahila Vikas Samaj donations"
                  className="w-full max-h-[58vh] md:max-h-[480px] object-contain"
                />
              </div>

              <div className="mt-6 bg-[#f2f1ec] border border-[#dedcd3] rounded-sm p-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-sm border border-[#dedcd3] bg-[#fafaf7] text-[#1b4332] flex items-center justify-center shrink-0 mt-0.5">
                    <Landmark size={16} strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#535c56] font-medium">
                      UPI ID
                    </p>
                    <p className="text-lg sm:text-xl font-semibold text-[#1f2421] break-all mt-0.5">
                      {upiId}
                    </p>
                    <p className="text-sm text-[#535c56] mt-1.5">
                      Payee: Mahila Vikas Samaj
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </main>
  );
};

export default Donate;
