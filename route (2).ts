import { NextResponse } from "next/server";
import { transitionSitting, type SittingState } from "@/lib/simulation";
const states = ["scheduled","opening","in_session","paused","adjourning","completed","error"];
export async function POST(request: Request) {
  const body = await request.json();
  if (!states.includes(body.current) || !states.includes(body.next)) {
    return NextResponse.json({ error: "Invalid sitting state" }, { status: 400 });
  }
  try {
    return NextResponse.json({ state: transitionSitting(body.current as SittingState, body.next as SittingState) });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Invalid transition" }, { status: 409 });
  }
}