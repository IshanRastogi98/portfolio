import { getProfile } from "@/lib/firestore/profile";
import ProfileForm from "./ProfileForm";

export default async function ProfilePage() {
  const profile = await getProfile();
  return (
    <div className="min-h-screen bg-[#0b0d12] text-white">
      {/* Ambient Glow background for Dashboard context */}
      <div className="pointer-events-none fixed -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[150px]" />

      <section className="relative z-10 space-y-12 max-w-5xl mx-auto px-6 py-12">
        <header className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-indigo-300 to-purple-500">
            Profile Settings
          </h1>
          <p className="text-gray-400 max-w-xl">
            Fine-tune your digital identity and manage how you are perceived by visitors.
          </p>
          <div className="h-[1px] w-full bg-gradient-to-r from-purple-500/30 to-transparent mt-4" />
        </header>

        <ProfileForm profileFetched={profile} />
      </section>
    </div>
  );
}