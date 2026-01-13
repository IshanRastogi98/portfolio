"use client";

import React from "react";

/* ===============================
   Utils
================================ */

const DAY = 24 * 60 * 60 * 1000;

const getColor = (count) => {
  if (count === 0) return "bg-white/5";
  if (count < 3) return "bg-purple-500/30";
  if (count < 6) return "bg-purple-500/60";
  return "bg-purple-500";
};

const formatDate = (date) =>
  date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

/* ===============================
   Heatmap Component
================================ */

const LeetCodeHeatmap = ({ submissionCalendar }) => {
  if (!submissionCalendar) return null;

  // convert timestamps → map
  const data = Object.entries(submissionCalendar).map(
    ([ts, count]) => ({
      date: new Date(Number(ts) * 1000),
      count,
    })
  );

  const dates = data.map((d) => d.date.getTime());
  const start = new Date(Math.min(...dates));
  const end = new Date(Math.max(...dates));

  // normalize start to Sunday
  start.setDate(start.getDate() - start.getDay());

  const days = [];
  for (let d = new Date(start); d <= end; d = new Date(d.getTime() + DAY)) {
    const found = data.find(
      (x) => x.date.toDateString() === d.toDateString()
    );
    days.push({
      date: new Date(d),
      count: found ? found.count : 0,
    });
  }

  return (
    <div className="overflow-x-auto mt-8">
      <div
        className="grid grid-flow-col auto-cols-max gap-2"
        style={{ gridTemplateRows: "repeat(7, minmax(0, 1fr))" }}
      >
        {days.map((day, i) => (
          <div
            key={i}
            title={`${formatDate(day.date)} — ${day.count} submissions`}
            className={`
              w-3 h-3 md:w-4 md:h-4
              rounded-sm
              ${getColor(day.count)}
              transition-transform
              hover:scale-125
            `}
          />
        ))}
      </div>
    </div>
  );
};

export default LeetCodeHeatmap;
