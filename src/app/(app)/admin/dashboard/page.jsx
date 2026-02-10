import { getProjects } from "@/lib/firestore/projects";
import { getSkills } from "@/lib/firestore/skills";
import { db } from "@/lib/firestore/firestore";
import { collection, getCountFromServer } from "firebase/firestore";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardHeader from "@/components/admin/DashboardHeader";
import DashboardNavCard from "@/components/admin/DashboardNavCard";
import AdminApplicationsPanel from "@/components/admin/AdminApplicationsPanel";
import { FolderKanban, BrainCircuit, History, User } from "lucide-react";
import RefreshBtn from "@/components/admin/RefreshBtn";
import { seoConfig } from "@/configs/metadata";

export const metadata = seoConfig.routes["/admin/dashboard"];

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {

  // 1. Fetch summary data
  const projects = await getProjects().catch(() => []);

  // Skills returns an object { category_id: [skills...], ... }
  const skillsData = await getSkills().catch(() => ({}));
  const totalSkills = Object.values(skillsData).flat().length;

  // Fetch timeline count
  let timelineCount = 0;
  try {
    const timelineColl = collection(db, "portfolio", "profile", "timeline");
    const snapshot = await getCountFromServer(timelineColl);
    timelineCount = snapshot.data().count;
  } catch (error) {
    console.error("Failed to fetch timeline count:", error);
  }





  const navItems = [
    {
      title: "Projects",
      description: "Manage your portfolio projects, case studies, and featured work.",
      icon: FolderKanban,
      href: "/admin/dashboard/projects",
      stats: `${projects.length} Projects`,
      actionLabel: "View Projects",
    },
    {
      title: "Skills",
      description: "Organize technical skills, categories, and proficiency levels.",
      icon: BrainCircuit,
      href: "/admin/dashboard/skills",
      stats: `${totalSkills} Skills`,
      actionLabel: "Manage Skills",
    },
    {
      title: "Timeline",
      description: "Update your career journey, education, and key milestones.",
      icon: History,
      href: "/admin/dashboard/timeline",
      title: "Timeline",
      description: "Update your career journey, education, and key milestones.",
      icon: History,
      href: "/admin/dashboard/timeline",
      stats: `${timelineCount} Entries`,
      actionLabel: "Update Timeline",
    },
    {
      title: "Profile",
      description: "Edit personal details, bio, contact info, and resume.",
      icon: User,
      href: "/admin/dashboard/profile",
      stats: "Personal Info",
      actionLabel: "Edit Profile",
    },
  ];

  return (
    <ProtectedRoute allowedRoles={["admin", "master"]}>
      <div className="min-h-screen bg-[#0b0d12] text-white">
        {/* Ambient Glow background */}
        <div className="pointer-events-none fixed -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[150px]" />
        <div className="pointer-events-none fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-indigo-600/5 blur-[120px]" />

        <section className="relative z-10 max-w-7xl mx-auto px-6 py-12">

          <DashboardHeader
            title="Admin Dashboard"
            description="Welcome back. Select a module to manage your portfolio content."
            logoutAllowed={true}
            actionLabel="Back to Home"
            actionHref="/"
          >
            <RefreshBtn />
          </DashboardHeader>



          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {navItems.map((item, index) => (
              <DashboardNavCard
                key={item.title}
                {...item}
              />
            ))}
          </div>

          <AdminApplicationsPanel />
        </section>
      </div>
    </ProtectedRoute>
  );
}
