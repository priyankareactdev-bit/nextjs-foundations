import { updateProfile } from "./actions";

export default function ProfilesPage() {
  return (
    <form action={updateProfile}>
      <input name="email" placeholder="Enter email" />
      <button type="submit">Update</button>
    </form>
  );
}
