import { NextResponse } from "next/server";
import { calculateDivision } from "@/lib/voting";
export async function POST(request: Request) {
  const body = await request.json();
  if (!Array.isArray(body.votes) || !Number.isInteger(body.requiredQuorum)) {
    return NextResponse.json({ error: "votes array and integer requiredQuorum are required" }, { status: 400 });
  }
  try {
    return NextResponse.json(calculateDivision(body.votes, {
      requiredQuorum: body.requiredQuorum,
      requiredMajority: body.requiredMajority
    }));
  } catch {
    return NextResponse.json({ error: "Unable to calculate division" }, { status: 400 });
  }
}