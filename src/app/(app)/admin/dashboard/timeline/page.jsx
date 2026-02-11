import { db, serializeFirestoreDoc } from "@/lib/firestore/firestore";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import TimelineClient from "./TimelineClient";
import { seoConfig } from "@/configs/metadata";

export const metadata = seoConfig.routes["/admin/dashboard/timeline"];

export const dynamic = "force-dynamic";

export default async function TimelineAdminPage() {
  const q = query(
    collection(db, "portfolio", "profile", "timeline"),
    orderBy("timeline.order", "asc")
  );
  const snap = await getDocs(q);

  const timelineData = snap.docs.map((doc) => ({
    id: doc.id,
    ...(serializeFirestoreDoc(doc.data())),
    // Parse dates or timestamps if needed, but schema says strings.
    // If we had timestamps, we'd need to serialize them here.
  }));

  return (
    <div className="relative min-h-screen bg-[#0b0f15] text-white">
      {/* Glow */}
      <div className="pointer-events-none fixed -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[150px]" />

      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <TimelineClient timelineFetched={timelineData} />
      </section>
    </div>
  );
}

