import { tasks } from "@/lib/tasks";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(tasks);
}

export async function POST(request) {
  const body = await request.json();

  const newTask = {
    id: Date.now(),
    title: body.title,
    completed: false,
  };

  tasks.push(newTask);

  return NextResponse.json(newTask, { status: 201 });
}
