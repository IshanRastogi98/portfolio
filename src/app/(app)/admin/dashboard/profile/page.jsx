import { getProfile } from "@/lib/firestore/profile";
import ProfileForm from "./ProfileForm";

export default async function ProfilePage() {
  const profile = await getProfile();
  return (
    <section className="space-y-10">
      {/* Header */}
      <header>
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-sm text-zinc-500">
          Manage your public profile information
        </p>
      </header>

      {/* Main content */}
      <ProfileForm profileFetched={profile} />
    </section>
  );
}
