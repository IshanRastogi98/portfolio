"use client";
import React, { useEffect, useState, useRef, useMemo } from "react";
import { useReveal } from "@/hooks/useReveal";
import SectionHeading from "../SectionHeading";
import {
  FaTrophy,
  FaFire,
  FaRankingStar,
  FaCheckDouble,
  FaCode,
  FaCircleExclamation,
} from "react-icons/fa6";
import {
  subDays,
  format,
  isSameDay,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  addDays,
  fromUnixTime,
} from "date-fns";
// import LeetCodeHeatmap from "../LeetCodeHeatmap";

// --- 1. Custom Hook for Data Fetching ---
const useLeetCodeData = (username) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        // Using a proxy or direct API if CORS allows.
        // For production, use a Next.js API route to avoid CORS issues.
        const res = await fetch(
          `https://leetcode-stats-api.herokuapp.com/${username}`
        );
        // console.log("username", username);
        if (!res.ok) throw new Error("Failed to fetch");

        const json = await res.json();
        if (json.status === "error") throw new Error(json.message);

        setData(json);
      } catch (err) {
        if (process.env.NODE_ENV === "development")
          console.log("[Leetcode stats fetch error]", err);
        setError("Could not load stats. Internal Server Error.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [username]);

  return { data, loading, error };
};

// --- 2. Sub-Component: Glowing Difficulty Bar ---
const DifficultyBar = ({ label, count, total, colorClass, bgClass, delay }) => {
  const ref = useRef(null);
  useReveal(ref, { fromX: -20, delay });

  const percentage = Math.min((count / (total || 1)) * 100, 100);

  return (
    <div ref={ref} className="mb-6 last:mb-0">
      <div className="flex justify-between items-end mb-2">
        <span className={`text-sm font-bold tracking-wide ${colorClass}`}>
          {label}
        </span>
        <span className="text-xs text-gray-400 font-mono">
          <span className="text-white text-sm">{count}</span>
          <span className="opacity-50">/{total}</span>
        </span>
      </div>
      {/* Track */}
      <div className="w-full h-3 bg-gray-800/50 rounded-full overflow-hidden border border-white/5 relative">
        {/* Fill */}
        <div
          className={`h-full rounded-full ${bgClass} relative`}
          style={{
            width: `${percentage}%`,
            transition: "width 1.5s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Internal Glint */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-white/50 opacity-50" />
          {/* End Glow */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white blur-[2px] rounded-full opacity-70" />
        </div>
      </div>
    </div>
  );
};

// --- 3. Sub-Component: The Heatmap Grid ---
const ActivityHeatmap = ({ calendar }) => {
  // --- 1. Data Processing ---
  const { weeks, monthLabels, totalCount, maxCount } = useMemo(() => {
    if (!calendar)
      return { weeks: [], monthLabels: [], totalCount: 0, maxCount: 0 };

    // A. Fast lookup map
    const submissionMap = new Map();
    let max = 0;
    let total = 0;

    Object.entries(calendar).forEach(([ts, count]) => {
      const dateStr = format(fromUnixTime(parseInt(ts)), "yyyy-MM-dd");
      submissionMap.set(dateStr, count);
      if (count > max) max = count;
      total += count;
    });

    // B. Date range (exactly 1 year)
    const today = new Date();
    const startDate = subDays(today, 365);

    // C. Generate weeks
    const allDays = eachDayOfInterval({ start: startDate, end: today });
    const weeks = [];
    let currentWeek = [];

    const startDayOfWeek = parseInt(format(startDate, "i")); // 1 = Mon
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

    // D. Month labels (LeetCode-style)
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

    return {
      weeks,
      monthLabels,
      totalCount: total,
      maxCount: Math.max(max, 1),
    };
  }, [calendar]);

  // --- 2. Color Helper ---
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
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between mb-6 gap-4">
        <div>
          <h4 className="text-xs text-gray-500 uppercase tracking-widest font-semibold">
            Submission History
          </h4>
          <div className="text-sm text-gray-400 mt-1">
            <span className="text-white font-bold">{totalCount}</span>{" "}
            submissions in the last year
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>Less</span>
          <div className="w-3 h-3 rounded-[2px] bg-white/5" />
          <div className="w-3 h-3 rounded-[2px] bg-emerald-900/40" />
          <div className="w-3 h-3 rounded-[2px] bg-emerald-600/80" />
          <div className="w-3 h-3 rounded-[2px] bg-emerald-400" />
          <span>More</span>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex gap-2">
        {/* ⭐ Day Labels (LeetCode exact style) */}
        <div className="flex flex-col gap-[2px] pt-7.5 text-[10px] text-gray-500 font-medium">
          {["", "Mon", "", "Wed", "", "Fri", ""].map((label, i) => (
            <div key={i} className="h-3 leading-3">
              {label}
            </div>
          ))}
        </div>

        {/* Scrollable Heatmap */}
        <div className="flex-1 overflow-x-auto no-scrollbar py-4 px-2">
          <div className="min-w-max">
            {/* ⭐ Month Labels */}
            <div className="relative h-5 mb-2 text-xs text-gray-500">
              {monthLabels.map((m, i) => (
                <span
                  key={i}
                  className="absolute"
                  style={{ left: `${m.index * 14}px` }} // cell (12) + gap (2)
                >
                  {m.name}
                </span>
              ))}
            </div>

            {/* Grid */}
            <div className="flex gap-[2px]">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[2px]">
                  {week.map((day, di) => (
                    <div
                      key={di}
                      className={`
                        w-3 h-3 rounded-[2px] border
                        ${day ? getCellColor(day.count, day.intensity) : "bg-transparent border-transparent"}
                        ${day ? "hover:scale-150 hover:z-10 cursor-pointer" : ""}
                        transition-all duration-200
                      `}
                      title={
                        day
                          ? `${format(day.date, "MMM do, yyyy")}: ${day.count} submissions`
                          : ""
                      }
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

// --- Main Component ---
const LeetCodeSection = ({ username }) => {
  if (!username) {
    return null;
  }
  const sectionRef = useRef(null);
  useReveal(sectionRef);
  const { data, loading, error } = useLeetCodeData(username);

  return (
    <section ref={sectionRef} className="relative w-full px-6 md:px-12 py-20">
      {/* Background Decor */}
      <div className="pointer-events-none absolute right-10 top-20 w-[200px] h-[200px] bg-yellow-500/10 blur-[100px] rounded-full" />
      <div className="pointer-events-none absolute left-10 bottom-20 w-[300px] h-[300px] bg-emerald-500/10 blur-[100px] rounded-full" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <SectionHeading>Engineering Metrics</SectionHeading>
          <p className="mt-4 text-gray-400">
            Problem solving statistics pulled live from LeetCode.
          </p>
        </div>

        {error ? (
          <div className="w-full p-6 text-center rounded-2xl bg-red-500/10 border border-red-500/20 text-red-200">
            <FaCircleExclamation className="inline-block text-2xl mb-2" />
            <p>{error}</p>
          </div>
        ) : loading ? (
          // Skeleton Loader
          <div className="w-full h-96 rounded-3xl bg-white/5 animate-pulse border border-white/5" />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Left Column: The "Reactor Core" (Total Solved) */}
            <div
              className="
              lg:col-span-4 
              relative flex flex-col items-center justify-center
              p-8 rounded-[30px]
              bg-white/5 backdrop-blur-xl border border-white/10
              shadow-2xl overflow-hidden
            "
            >
              <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent" />

              <div className="relative z-10 flex flex-col items-center">
                <div className="p-4 rounded-full bg-white/5 border border-white/10 mb-6 text-yellow-400 text-3xl shadow-[0_0_30px_rgba(250,204,21,0.2)]">
                  <FaTrophy />
                </div>

                <span className="text-gray-400 text-sm font-medium uppercase tracking-widest">
                  Total Solved
                </span>

                <h2 className="text-7xl md:text-8xl font-bold text-white mt-2 mb-4 tracking-tighter drop-shadow-xl">
                  {data.totalSolved}
                </h2>

                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
                  <FaRankingStar className="text-purple-400" />
                  <span>
                    Global Rank: {parseInt(data.ranking).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Detailed Stats & Heatmap */}
            <div
              className="
              lg:col-span-8 
              flex flex-col gap-6
            "
            >
              {/* Row 1: Key Metrics Cards */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {/* Acceptance */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between">
                  <FaCheckDouble className="text-xl text-blue-400 mb-4" />
                  <div>
                    <div className="text-2xl font-bold text-white">
                      {data.acceptanceRate}%
                    </div>
                    <div className="text-xs text-gray-500 uppercase">
                      Acceptance
                    </div>
                  </div>
                </div>

                {/* Reputation (Simulated) */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between">
                  <FaFire className="text-xl text-orange-400 mb-4" />
                  <div>
                    <div className="text-2xl font-bold text-white">
                      {data.contributionPoints}
                    </div>
                    <div className="text-xs text-gray-500 uppercase">
                      Points
                    </div>
                  </div>
                </div>

                {/* Questions Total */}
                <div className="col-span-2 md:col-span-1 p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between">
                  <FaCode className="text-xl text-pink-400 mb-4" />
                  <div>
                    <div className="text-2xl font-bold text-white">
                      {data.totalQuestions}
                    </div>
                    <div className="text-xs text-gray-500 uppercase">
                      Total Available
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 2: Difficulty Breakdown */}
              <div className="p-6 md:p-8 rounded-[30px] bg-white/5 border border-white/10 backdrop-blur-md">
                <DifficultyBar
                  label="Easy"
                  count={data.easySolved}
                  total={data.totalEasy}
                  colorClass="text-emerald-400"
                  bgClass="bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.4)]"
                  delay={0.1}
                />
                <DifficultyBar
                  label="Medium"
                  count={data.mediumSolved}
                  total={data.totalMedium}
                  colorClass="text-yellow-400"
                  bgClass="bg-gradient-to-r from-yellow-600 to-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.4)]"
                  delay={0.2}
                />
                <DifficultyBar
                  label="Hard"
                  count={data.hardSolved}
                  total={data.totalHard}
                  colorClass="text-rose-400"
                  bgClass="bg-gradient-to-r from-rose-600 to-rose-400 shadow-[0_0_20px_rgba(251,113,133,0.4)]"
                  delay={0.3}
                />
              </div>

              {/* Row 3: Heatmap */}
              <ActivityHeatmap calendar={data.submissionCalendar} />
              {/*<LeetCodeHeatmap submissionCalendar={data.submissionCalendar} />*/}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LeetCodeSection;
