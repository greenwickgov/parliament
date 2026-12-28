# Greenwick Parliament Simulator

A Next.js / TypeScript starter for a persistent, simulated bicameral Parliament of Greenwick.

## Current build
- Dashboard with House (43 seats) and proposed Middle House (12 seats).
- MP and party profile structures.
- Automatic sitting state machine.
- Demo Question Time and debate generation (deterministic fallback).
- Bill creation and deterministic divisions.
- Drizzle/PostgreSQL schema for persistent records.
- Clear separation between AI-generated political content and deterministic legal/procedural rules.

## Run locally
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local`.
3. Set `DATABASE_URL` to a dedicated Neon PostgreSQL database.
4. Run `npm install`.
5. Run `npm run db:generate` and `npm run db:migrate`.
6. Run `npm run dev`.

The demo can be explored without an AI key. In demo mode, speeches are generated from seeded fictional demonstration members. These are explicitly labelled examples, not verified Greenwick MPs or statements of their real opinions.

## Important canon/data note
The app deliberately does not fabricate the complete 43-member roster, exact party seat counts, MP opinions, or final Middle House constitutional powers. Import verified Greenwick data before enabling a production simulation. The Middle House is marked proposed/configurable.

## AI integration
Set `OPENAI_API_KEY` and implement/enable the provider adapter in `src/lib/ai.ts`. The included fallback is deterministic demo content. Do not allow the model to calculate legal outcomes: all membership eligibility, quorum, vote counting, bill status transitions, and procedural permissions belong to application code.

## Deployment
Designed for Render web service + Neon PostgreSQL. Add environment variables in Render. This starter does not create a cloud service or deploy itself.
