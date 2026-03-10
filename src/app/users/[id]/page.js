export async function generateMetadata({ params }) {
  const { id } = await params;

  return {
    title: `User ${id}`,
    description: `Profile of user ${id}`,
  };
}

export default async function UsersPage({ params }) {
  const { id } = await params;

  return (
    <div>
      <h1>User ID: {id}</h1>
    </div>
  );
}
