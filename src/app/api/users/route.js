// src/app/api/users/route.js

let users = ["John", "Sarah", "Mike"];

// GET API
export async function GET() {
  return Response.json({
    users: users,
  });
}

// POST API
export async function POST(request) {
  const body = await request.json();

  const newUser = body.name;

  users.push(newUser);

  return Response.json({
    message: "User added successfully",
    users: users,
  });
}
