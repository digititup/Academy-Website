import { requireUser } from "@/lib/auth";
import { ProfileForm } from "@/components/ProfileForm";

export const metadata = { title: "Profile" };

export default async function Profile() {
  const user = await requireUser("/dashboard/profile");
  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-extrabold">Profile</h1>
      <ProfileForm name={user.name} phone={user.phone ?? ""} email={user.email} />
    </div>
  );
}
