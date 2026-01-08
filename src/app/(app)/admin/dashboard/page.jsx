import AdminApplicationsPanel from "@/components/admin/AdminApplicationsPanel";
import AdminShell from "./AdminShell";

export default function AdminHome() {
  return (
    <AdminShell>
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Welcome back 👋</h2>

        <p className="text-zinc-500 max-w-xl">
          Use the sidebar to manage your portfolio content.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Profile" desc="Social links & bio" />
          <StatCard title="Skills" desc="Tech stack" />
          <StatCard title="Projects" desc="Portfolio items" />
        </div>
        {/* MASTER ONLY */}
        <AdminApplicationsPanel />
      </section>
    </AdminShell>
  );
}

function StatCard({ title, desc }) {
  return (
    <div className="rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur border border-black/10 dark:border-white/10 p-6">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-zinc-500 mt-1">{desc}</p>
    </div>
  );
}
