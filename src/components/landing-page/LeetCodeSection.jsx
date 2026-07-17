"use client";
import React, { useEffect, useState, useRef, useMemo } from "react";
import { useReveal } from "@/hooks/useReveal";
import SectionHeading from "../SectionHeading";
import {
  FaTrophy,
  FaFire,
  FaRankingStar,
  FaCode,
  FaCircleExclamation,
} from "react-icons/fa6";
import {
  subDays,
  format,
  eachDayOfInterval,
  fromUnixTime,
} from "date-fns";
import { getLeetMetrics } from "@/app/(app)/actions";

const DifficultyBar = ({ label, count, total, colorClass, bgClass, delay }) => {
  const ref = useRef(null);
  useReveal(ref, { fromX: -20, delay });

  const percentage = Math.min((count / (total || 1)) * 100, 100);

  return (
    <div ref={ref} className="mb-6 last:mb-0">
      <div className="flex justify-between items-end mb-2">
        <span className={`text-sm font-bold tracking-wide ${colorClass}`}>{label}</span>
        <span className="text-xs text-gray-400 font-mono">
          <span className="text-white text-sm">{count}</span>
          <span className="opacity-50">/{total}</span>
        </span>
      </div>
      <div className="w-full h-3 bg-gray-800/50 rounded-full overflow-hidden border border-white/5 relative">
        <div
          className={`h-full rounded-full ${bgClass} relative`}
          style={{ width: `${percentage}%`, transition: "width 1.5s cubic-bezier(0.22, 1, 0.36, 1)" }}
        >
          <div className="absolute top-0 left-0 w-full h-[1px] bg-white/50 opacity-50" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white blur-[2px] rounded-full opacity-70" />
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, iconClass, value, label, className = "" }) => (
  <div className={`p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between ${className}`}>
    <Icon className={`text-xl mb-4 ${iconClass}`} />
    <div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-xs text-gray-500 uppercase">{label}</div>
    </div>
  </div>
);

const ActivityHeatmap = ({ calendar }) => {
  const { weeks, monthLabels, totalCount } = useMemo(() => {
    if (!calendar) return { weeks: [], monthLabels: [], totalCount: 0 };

    const submissionMap = new Map();
    let max = 0;
    let total = 0;

    Object.entries(calendar).forEach(([ts, count]) => {
      const dateStr = format(fromUnixTime(parseInt(ts)), "yyyy-MM-dd");
      submissionMap.set(dateStr, count);
      if (count > max) max = count;
      total += count;
    });

    const today = new Date();
    const startDate = subDays(today, 365);
    const allDays = eachDayOfInterval({ start: startDate, end: today });

    const weeks = [];
    let currentWeek = [];

    // pad the first week so it starts on Monday (i = 1)
    const startDayOfWeek = parseInt(format(startDate, "i"));
    for (let i = 1; i < startDayOfWeek; i++) currentWeek.push(null);

    allDays.forEach((day) => {
      const dateStr = format(day, "yyyy-MM-dd");
      const count = submissionMap.get(dateStr) || 0;
      const intensity = max > 0 ? count / max : 0;
      currentWeek.push({ date: day, count, intensity });

      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    });

    if (currentWeek.length) {
      while (currentWeek.length < 7) currentWeek.push(null);
      weeks.push(currentWeek);
    }

    const monthLabels = [];
    let lastMonth = null;

    weeks.forEach((week, index) => {
      const firstValidDay = week.find(Boolean)?.date;
      if (!firstValidDay) return;
      const month = format(firstValidDay, "MMM");
      if (month !== lastMonth) {
        monthLabels.push({ name: month, index });
        lastMonth = month;
      }
    });

    return { weeks, monthLabels, totalCount: total };
  }, [calendar]);

  const getCellColor = (count, intensity) => {
    if (!count) return "bg-white/5 border-transparent";
    if (intensity < 0.2) return "bg-emerald-900/40 border-emerald-900/50";
    if (intensity < 0.4) return "bg-emerald-800/60 border-emerald-700/50";
    if (intensity < 0.7) return "bg-emerald-600/80 border-emerald-500/50";
    return "bg-emerald-400 border-emerald-200 shadow-[0_0_8px_rgba(52,211,153,0.6)]";
  };

  if (!calendar) return null;

  return (
    <div className="w-full mt-8 p-6 rounded-[30px] bg-black/20 border border-white/5 backdrop-blur-sm">
      <div className="flex flex-wrap items-end justify-between mb-6 gap-4">
        <div>
          <h4 className="text-xs text-gray-500 uppercase tracking-widest font-semibold">
            Submission History
          </h4>
          <div className="text-sm text-gray-400 mt-1">
            <span className="text-white font-bold">{totalCount}</span> submissions in the last year
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>Less</span>
          <div className="w-3 h-3 rounded-[2px] bg-white/5" />
          <div className="w-3 h-3 rounded-[2px] bg-emerald-900/40" />
          <div className="w-3 h-3 rounded-[2px] bg-emerald-600/80" />
          <div className="w-3 h-3 rounded-[2px] bg-emerald-400" />
          <span>More</span>
        </div>
      </div>

      <div className="flex gap-2">
        <div className="flex flex-col gap-[2px] pt-7.5 text-[10px] text-gray-500 font-medium">
          {["", "Mon", "", "Wed", "", "Fri", ""].map((label, i) => (
            <div key={i} className="h-3 leading-3">{label}</div>
          ))}
        </div>

        <div className="flex-1 overflow-x-auto no-scrollbar py-4 px-2">
          <div className="min-w-max">
            <div className="relative h-5 mb-2 text-xs text-gray-500">
              {monthLabels.map((m, i) => (
                // 14px = cell(12) + gap(2)
                <span key={i} className="absolute" style={{ left: `${m.index * 14}px` }}>
                  {m.name}
                </span>
              ))}
            </div>
            <div className="flex gap-[2px]">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[2px]">
                  {week.map((day, di) => (
                    <div
                      key={di}
                      className={`
                        w-3 h-3 rounded-[2px] border transition-all duration-200
                        ${day ? getCellColor(day.count, day.intensity) : "bg-transparent border-transparent"}
                        ${day ? "hover:scale-150 hover:z-10 cursor-pointer" : ""}
                      `}
                      title={day ? `${format(day.date, "MMM do, yyyy")}: ${day.count} submissions` : ""}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const extractUsername = (data) => {
  if (!Array.isArray(data)) return "";
  const entry = data.find((el) => el?.platform?.trim().toLowerCase() === "leetcode");
  if (!entry) return "";
  return entry.url.split("https://leetcode.com/")[1]?.trim() ?? "";
};

const SkeletonLoader = () => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 animate-pulse">
    <div className="lg:col-span-4 h-72 rounded-[30px] bg-white/5 border border-white/5" />
    <div className="lg:col-span-8 flex flex-col gap-6">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="h-24 rounded-2xl bg-white/5 border border-white/5" />
        <div className="h-24 col-span-2 md:col-span-1 rounded-2xl bg-white/5 border border-white/5" />
        <div className="hidden md:block h-24 rounded-2xl bg-white/5 border border-white/5" />
      </div>
      <div className="h-48 rounded-[30px] bg-white/5 border border-white/5" />
      <div className="h-36 rounded-[30px] bg-white/5 border border-white/5" />
    </div>
  </div>
);

const LeetCodeSection = ({ unprocessedData }) => {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({});

  const username = extractUsername(unprocessedData);

  useEffect(() => {
    if (!username) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getLeetMetrics({ username });
        if (res.type !== "success") throw new Error(res.message ?? "Failed to fetch");
        setData(res.data);
      } catch (err) {
        if (process.env.NODE_ENV === "development")
          console.log("[LeetCodeSection] fetch error:", err);
        setError(err.message ?? "Could not load stats.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [username]);

  const sectionRef = useRef(null);
  useReveal(sectionRef);

  const DIFFICULTY_BARS = [
    {
      label: "Easy",
      count: data?.easySolved,
      total: data?.totalEasy,
      colorClass: "text-emerald-400",
      bgClass: "bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.4)]",
      delay: 0.1,
    },
    {
      label: "Medium",
      count: data?.mediumSolved,
      total: data?.totalMedium,
      colorClass: "text-yellow-400",
      bgClass: "bg-gradient-to-r from-yellow-600 to-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.4)]",
      delay: 0.2,
    },
    {
      label: "Hard",
      count: data?.hardSolved,
      total: data?.totalHard,
      colorClass: "text-rose-400",
      bgClass: "bg-gradient-to-r from-rose-600 to-rose-400 shadow-[0_0_20px_rgba(251,113,133,0.4)]",
      delay: 0.3,
    },
  ];

  return (
    <section ref={sectionRef} className="relative w-full px-6 md:px-12 py-20">
      <div className="pointer-events-none absolute right-10 top-20 w-[200px] h-[200px] bg-yellow-500/10 blur-[100px] rounded-full" />
      <div className="pointer-events-none absolute left-10 bottom-20 w-[300px] h-[300px] bg-emerald-500/10 blur-[100px] rounded-full" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <SectionHeading>Engineering Metrics</SectionHeading>
          <p className="mt-4 text-gray-400">Problem solving statistics pulled live from LeetCode.</p>
        </div>

        {error ? (
          <div className="w-full p-6 text-center rounded-2xl bg-red-500/10 border border-red-500/20 text-red-200">
            <FaCircleExclamation className="inline-block text-2xl mb-2" />
            <p>{error}</p>
          </div>
        ) : loading ? (
          <SkeletonLoader />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            <div className="lg:col-span-4 relative flex flex-col items-center justify-center p-8 rounded-[30px] bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="p-4 rounded-full bg-white/5 border border-white/10 mb-6 text-yellow-400 text-3xl shadow-[0_0_30px_rgba(250,204,21,0.2)]">
                  <FaTrophy />
                </div>
                <span className="text-gray-400 text-sm font-medium uppercase tracking-widest">
                  Total Solved
                </span>
                <h2 className="text-7xl md:text-8xl font-bold text-white mt-2 mb-4 tracking-tighter drop-shadow-xl">
                  {data?.totalSolved ?? "—"}
                </h2>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
                  <FaRankingStar className="text-purple-400" />
                  <span>Global Rank: {parseInt(data?.ranking).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                <StatCard
                  icon={FaFire}
                  iconClass="text-orange-400"
                  value={data?.contributionPoints}
                  label="Points"
                />
                <StatCard
                  icon={FaCode}
                  iconClass="text-pink-400"
                  value={data?.totalQuestions}
                  label="Total Available"
                />
              </div>

              <div className="p-6 md:p-8 rounded-[30px] bg-white/5 border border-white/10 backdrop-blur-md">
                {DIFFICULTY_BARS.map((bar) => (
                  <DifficultyBar key={bar.label} {...bar} />
                ))}
              </div>

              <ActivityHeatmap calendar={data?.submissionCalendar} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LeetCodeSection;