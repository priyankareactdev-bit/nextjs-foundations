export default function UsersPage() {
  const users = [
    { id: 1, name: "Priya", role: "Admin" },
    { id: 2, name: "Rahul", role: "User" },
    { id: 3, name: "Anil", role: "Manager" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Users</h1>

      <table className="border w-full">
        <thead>
          <tr className="bg-gray-300">
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Role</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="border p-2">{user.id}</td>
              <td className="border p-2">{user.name}</td>
              <td className="border p-2">{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
