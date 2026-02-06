"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowUpDown, Briefcase, MapPin, Calendar } from "lucide-react";
import { toast } from "sonner";
import { db } from "@/lib/firestore/firestore";

export default function TimelineAdminPage() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        setLoading(true);
        const q = query(
          collection(db, "portfolio", "profile", "timeline"),
          orderBy("timeline.order", "asc")
        );
        const snap = await getDocs(q);

        const data = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setItems(data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load timeline data");
      } finally {
        setLoading(false);
      }
    };

    fetchTimeline();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0b0f15] text-white px-4 md:px-10 py-10">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 rounded-full bg-gradient-to-br from-purple-700/30 to-indigo-600/20 blur-2xl" />
      <div className="pointer-events-none absolute top-10 right-8 w-48 h-48 rounded-full bg-gradient-to-br from-sky-600/25 to-blue-400/18 blur-2xl" />

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-300 to-white">
            Timeline Manager
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Control experience, journey, and ordering
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            href="/admin/dashboard/timeline/edit"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600/90 hover:bg-purple-600 transition text-sm"
          >
            <Plus size={16} /> Create
          </Link>

          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/8 hover:bg-white/12 border border-white/10 transition text-sm"
            onClick={() => toast.info("Reorder mode coming soon")}
          >
            <ArrowUpDown size={16} /> Reorder
          </button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="text-gray-400">Loading timeline…</div>
      ) : (
        <AnimatePresence>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 relative z-10">
            {items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <Link
                  href={`/admin/dashboard/timeline/edit?id=${item.id}`}
                  className="group block h-full rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-5 hover:border-purple-400/40 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 text-purple-300 text-sm">
                      <Briefcase size={16} />
                      <span className="capitalize">{item.timeline?.type}</span>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/8 border border-white/10">
                      #{item.timeline?.order}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight group-hover:text-purple-300 transition">
                    {item.role}
                  </h3>

                  <p className="text-sm text-gray-400 mt-1">{item.company}</p>

                  <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {item.start_date} —{" "}
                      {item.is_current ? "Present" : item.end_date}
                    </span>
                    {item.location && (
                      <span className="flex items-center gap-1">
                        <MapPin size={14} /> {item.location}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm text-gray-300 line-clamp-3">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tech_stack?.slice(0, 4).map((t, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 rounded-full bg-white/8 border border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                    {item.tech_stack?.length > 4 && (
                      <span className="text-xs text-gray-400">+more</span>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      )}
    </div>
  );
}
