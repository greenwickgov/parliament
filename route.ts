import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({
    status: "ok",
    application: "Greenwick Parliament Simulator",
    mode: process.env.SIMULATION_MODE ?? "demo",
    databaseConfigured: Boolean(process.env.DATABASE_URL),
    aiConfigured: Boolean(process.env.OPENAI_API_KEY)
  });
}