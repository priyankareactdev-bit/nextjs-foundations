import { tasks } from "@/lib/tasks";
import { NextResponse } from "next/server";

// GET task by id
export async function GET(request, { params }) {
  const { id } = await params;
  const task = tasks.find((t) => t.id == id);

  if (!task) {
    return NextResponse.json({ message: "Task not found" }, { status: 404 });
  }

  return NextResponse.json(task);
}

// UPDATE task
export async function PUT(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  const task = tasks.find((t) => t.id == id);

  if (!task) {
    return NextResponse.json({ message: "Task not found" }, { status: 404 });
  }

  task.title = body.title;
  task.completed = body.completed;

  return NextResponse.json(task);
}

// DELETE task
export async function DELETE(request, { params }) {
  const { id } = await params;
  const index = tasks.findIndex((t) => t.id == id);

  if (index === -1) {
    return NextResponse.json({ message: "Task not found" }, { status: 404 });
  }

  const deleted = tasks.splice(index, 1);
  return NextResponse.json(deleted[0]);
}
