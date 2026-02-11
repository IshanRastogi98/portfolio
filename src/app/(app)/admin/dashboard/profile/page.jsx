import { getProfile } from "@/lib/firestore/profile";
import ProfileForm from "./ProfileForm";
import DashboardHeader from "@/components/admin/DashboardHeader";
import { seoConfig } from "@/configs/metadata";

export const metadata = seoConfig.routes["/admin/dashboard/profile"];

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const profile = await getProfile();
  return (
    <div className="min-h-screen bg-[#0b0d12] text-white">
      {/* Ambient Glow background for Dashboard context */}
      <div className="pointer-events-none fixed -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[150px]" />

      <section className="relative z-10 space-y-12 max-w-5xl mx-auto px-6 py-12">
        <DashboardHeader
          title="Profile Settings"
          description="Fine-tune your digital identity and manage how you are perceived by visitors."
          backUrl="/admin/dashboard"
        />

        <ProfileForm profileFetched={profile} />
      </section>
    </div>
  );
}