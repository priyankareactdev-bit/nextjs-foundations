import { Suspense } from "react";
import UsersList from "./UsersList";
import UsersLoading from "./UsersLoading";

export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard</h1>

      <Suspense fallback={<UsersLoading />}>
        <UsersList />
      </Suspense>
    </div>
  );
}
