import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Quote, Star, Users } from "lucide-react";
import Loader from "../common/Loader";
import axiosClient from "../../api/axiosClient";

export default function TestimonialsCarousel() {
  const [testimonialsData, setTestimonialsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosClient
      .get("/clients")
      .then((res) => {
        const formatted = (res.data || []).map((item) => ({
          id: item._id,
          name: item.name,
          position: item.role,
          company: item.company,
          testimonial: (item.message || "").replace(/"/g, ""),
          rating: item.rating || 5,
          avatar: item.avatar
            ? item.avatar
            : (item.name || "C")
                .split(" ")
                .map((n) => n[0])
                .join(""),
        }));

        setTestimonialsData(formatted);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (!loading && !testimonialsData.length) return null;

  // Duplicate list enough times for seamless infinite marquee
  const repeated =
    testimonialsData.length > 0
      ? [...testimonialsData, ...testimonialsData, ...testimonialsData]
      : [];

  return (
    <section
      id="testimonials"
      className="relative py-8 md:py-10 px-4 scroll-mt-20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-300">
            <Users className="h-3.5 w-3.5" />
            Client Feedback
          </span>
          <h2 className="mb-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Client Testimonials
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg">
            What clients and colleagues say about working with me
          </p>
        </div>

        {loading ? (
          <div className="py-12">
            <Loader size={36} />
          </div>
        ) : (
          <div className="relative overflow-hidden py-2">
            {/* Side Fade Masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0A0B0E] to-transparent sm:w-20" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0A0B0E] to-transparent sm:w-20" />

            {/* Continuous 2-Card-Visible Slider Track */}
            <motion.div
              className="flex gap-6"
              animate={{ x: ["0%", "-33.333%"] }}
              transition={{
                duration: Math.max(18, testimonialsData.length * 7),
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {repeated.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="w-[88vw] shrink-0 sm:w-[440px] md:w-[calc(50%-12px)] md:max-w-[600px]"
                >
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#111311]/95 p-6 backdrop-blur-xl sm:p-7">
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <Quote className="h-8 w-8 text-emerald-400/80" />
                        <div className="flex items-center gap-1">
                          {Array.from({ length: item.rating }).map((_, s) => (
                            <Star
                              key={s}
                              className="h-4 w-4 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                      </div>

                      <p className="mb-6 text-sm leading-relaxed text-gray-300 sm:text-base line-clamp-4">
                        &ldquo;{item.testimonial}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center gap-3.5 border-t border-white/10 pt-4">
                      {item.avatar && item.avatar.startsWith("http") ? (
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="h-11 w-11 rounded-full border border-emerald-400/40 object-cover"
                        />
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-400/15 text-sm font-bold text-emerald-300">
                          {item.avatar}
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-bold text-white">
                          {item.name}
                        </div>
                        <div className="text-xs text-emerald-400">
                          {item.position}
                          {item.company ? ` • ${item.company}` : ""}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
