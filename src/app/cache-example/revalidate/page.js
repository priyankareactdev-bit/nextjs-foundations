async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    next: { revalidate: 10 },
  });

  const users = await res.json();

  return users;
}

export default async function Page() {
  const users = await getUsers();

  return (
    <div>
      <h1>Revalidated Users (10s)</h1>

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}
