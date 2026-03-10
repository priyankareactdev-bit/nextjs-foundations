import { notFound } from "next/navigation";

export default async function UserPage({ params }) {
  const { id } = await params; // unwrap the Promise

  const users = [1, 2, 3];

  const userExists = users.includes(Number(id));

  if (!userExists) {
    notFound();
  }

  return (
    <div>
      <h1>User ID: {id}</h1>
    </div>
  );
}
