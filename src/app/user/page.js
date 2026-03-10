async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");

  const users = await res.json();

  return users;
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div>
      <h1>Users List</h1>

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}
