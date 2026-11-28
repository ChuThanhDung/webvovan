import { NextResponse } from "next/server";

function handle404() {
  return NextResponse.json(
    {
      ok: false,
      success: false,
      error: "404 Not Found",
    },
    { status: 404 }
  );
}

export async function GET() {
  return handle404();
}

export async function POST() {
  return handle404();
}

export async function PUT() {
  return handle404();
}

export async function PATCH() {
  return handle404();
}

export async function DELETE() {
  return handle404();
}
