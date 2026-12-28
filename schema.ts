import { pgTable, uuid, varchar, text, integer, boolean, timestamp, jsonb, pgEnum, uniqueIndex } from "drizzle-orm/pg-core";

export const chamberType = pgEnum("chamber_type", ["house_of_representatives", "middle_house"]);
export const memberStatus = pgEnum("member_status", ["active", "vacant", "suspended", "former"]);
export const billStatus = pgEnum("bill_status", ["draft", "introduced", "first_reading", "second_reading", "committee", "third_reading", "passed_origin", "under_review", "mediation", "awaiting_assent", "enacted", "rejected", "withdrawn"]);
export const voteChoice = pgEnum("vote_choice", ["aye", "no", "abstain", "absent", "paired"]);
export const sittingStatus = pgEnum("sitting_status", ["scheduled", "opening", "in_session", "paused", "adjourning", "completed", "error"]);

export const parties = pgTable("parties", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 120 }).notNull().unique(),
  abbreviation: varchar("abbreviation", { length: 20 }),
  description: text("description"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
export const chambers = pgTable("chambers", {
  id: uuid("id").defaultRandom().primaryKey(),
  code: chamberType("code").notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  configuredSeats: integer("configured_seats").notNull(),
  constitutionalStatus: varchar("constitutional_status", { length: 30 }).notNull().default("proposed"),
  rules: jsonb("rules").$type<Record<string, unknown>>().notNull().default({})
});
export const electorates = pgTable("electorates", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 120 }).notNull().unique(),
  state: varchar("state", { length: 80 }).notNull()
});
export const members = pgTable("members", {
  id: uuid("id").defaultRandom().primaryKey(),
  displayName: varchar("display_name", { length: 160 }).notNull(),
  chamberId: uuid("chamber_id").references(() => chambers.id).notNull(),
  electorateId: uuid("electorate_id").references(() => electorates.id),
  memberStatus: memberStatus("member_status").notNull().default("active"),
  role: varchar("role", { length: 100 }),
  biography: text("biography"),
  profileVerified: boolean("profile_verified").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
export const memberProfiles = pgTable("member_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  memberId: uuid("member_id").references(() => members.id).notNull().unique(),
  partyLoyalty: integer("party_loyalty").notNull().default(50),
  independence: integer("independence").notNull().default(50),
  debateAggressiveness: integer("debate_aggressiveness").notNull().default(50),
  compromiseWillingness: integer("compromise_willingness").notNull().default(50),
  constituencyPriority: integer("constituency_priority").notNull().default(50),
  policyPositions: jsonb("policy_positions").$type<Record<string, number>>().notNull().default({}),
  personality: jsonb("personality").$type<Record<string, unknown>>().notNull().default({}),
  verifiedByAdmin: boolean("verified_by_admin").notNull().default(false),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});
export const affiliations = pgTable("member_affiliations", {
  id: uuid("id").defaultRandom().primaryKey(),
  memberId: uuid("member_id").references(() => members.id).notNull(),
  partyId: uuid("party_id").references(() => parties.id),
  role: varchar("role", { length: 80 }),
  validFrom: timestamp("valid_from", { withTimezone: true }).notNull(),
  validTo: timestamp("valid_to", { withTimezone: true })
});
export const partyPolicies = pgTable("party_policies", {
  id: uuid("id").defaultRandom().primaryKey(),
  partyId: uuid("party_id").references(() => parties.id).notNull(),
  policyArea: varchar("policy_area", { length: 100 }).notNull(),
  positionScore: integer("position_score").notNull(),
  positionText: text("position_text").notNull(),
  strength: integer("strength").notNull().default(50),
  effectiveFrom: timestamp("effective_from", { withTimezone: true }).defaultNow().notNull(),
  effectiveTo: timestamp("effective_to", { withTimezone: true })
});
export const governments = pgTable("governments", {
  id: uuid("id").defaultRandom().primaryKey(),
  primeMinister: varchar("prime_minister", { length: 160 }).notNull(),
  startDate: timestamp("start_date", { withTimezone: true }).notNull(),
  endDate: timestamp("end_date", { withTimezone: true }),
  coalition: jsonb("coalition").$type<string[]>().notNull().default([]),
  status: varchar("status", { length: 40 }).notNull().default("current")
});
export const sittings = pgTable("sittings", {
  id: uuid("id").defaultRandom().primaryKey(),
  chamberId: uuid("chamber_id").references(() => chambers.id).notNull(),
  sittingNumber: integer("sitting_number").notNull(),
  sittingDate: timestamp("sitting_date", { withTimezone: true }).notNull(),
  status: sittingStatus("status").notNull().default("scheduled"),
  currentAgendaItem: varchar("current_agenda_item", { length: 160 }),
  stateSnapshot: jsonb("state_snapshot").$type<Record<string, unknown>>().notNull().default({}),
  startedAt: timestamp("started_at", { withTimezone: true }),
  completedAt: timestamp("completed_at", { withTimezone: true })
});
export const bills = pgTable("bills", {
  id: uuid("id").defaultRandom().primaryKey(),
  publicId: varchar("public_id", { length: 40 }).notNull().unique(),
  title: varchar("title", { length: 240 }).notNull(),
  sponsorMemberId: uuid("sponsor_member_id").references(() => members.id),
  originatingChamberId: uuid("originating_chamber_id").references(() => chambers.id).notNull(),
  status: billStatus("status").notNull().default("draft"),
  policyArea: varchar("policy_area", { length: 100 }),
  currentVersion: integer("current_version").notNull().default(1),
  fiscalImpact: text("fiscal_impact"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
export const billVersions = pgTable("bill_versions", {
  id: uuid("id").defaultRandom().primaryKey(),
  billId: uuid("bill_id").references(() => bills.id).notNull(),
  version: integer("version").notNull(),
  fullText: text("full_text").notNull(),
  explanatoryNotes: text("explanatory_notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
export const amendments = pgTable("amendments", {
  id: uuid("id").defaultRandom().primaryKey(),
  billId: uuid("bill_id").references(() => bills.id).notNull(),
  proposerMemberId: uuid("proposer_member_id").references(() => members.id).notNull(),
  text: text("text").notNull(),
  rationale: text("rationale"),
  status: varchar("status", { length: 40 }).notNull().default("proposed")
});
export const divisions = pgTable("votes", {
  id: uuid("id").defaultRandom().primaryKey(),
  billId: uuid("bill_id").references(() => bills.id),
  sittingId: uuid("sitting_id").references(() => sittings.id).notNull(),
  chamberId: uuid("chamber_id").references(() => chambers.id).notNull(),
  question: text("question").notNull(),
  eligibleMemberIds: jsonb("eligible_member_ids").$type<string[]>().notNull(),
  ayes: integer("ayes").notNull().default(0),
  noes: integer("noes").notNull().default(0),
  abstentions: integer("abstentions").notNull().default(0),
  result: varchar("result", { length: 30 }),
  finalisedAt: timestamp("finalised_at", { withTimezone: true })
});
export const individualVotes = pgTable("individual_votes", {
  id: uuid("id").defaultRandom().primaryKey(),
  divisionId: uuid("division_id").references(() => divisions.id).notNull(),
  memberId: uuid("member_id").references(() => members.id).notNull(),
  choice: voteChoice("choice").notNull(),
  reasoning: text("reasoning"),
  predictedChoice: voteChoice("predicted_choice"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
export const speeches = pgTable("speeches", {
  id: uuid("id").defaultRandom().primaryKey(),
  sittingId: uuid("sitting_id").references(() => sittings.id).notNull(),
  memberId: uuid("member_id").references(() => members.id),
  speakerLabel: varchar("speaker_label", { length: 180 }).notNull(),
  speechType: varchar("speech_type", { length: 80 }).notNull(),
  content: text("content").notNull(),
  position: varchar("position", { length: 30 }),
  aiGenerated: boolean("ai_generated").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
export const questions = pgTable("questions", {
  id: uuid("id").defaultRandom().primaryKey(),
  sittingId: uuid("sitting_id").references(() => sittings.id).notNull(),
  askingMemberId: uuid("asking_member_id").references(() => members.id),
  ministerMemberId: uuid("minister_member_id").references(() => members.id),
  questionText: text("question_text").notNull(),
  answerText: text("answer_text"),
  status: varchar("status", { length: 40 }).notNull().default("submitted"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
export const hansard = pgTable("hansard", {
  id: uuid("id").defaultRandom().primaryKey(),
  sittingId: uuid("sitting_id").references(() => sittings.id).notNull().unique(),
  transcript: text("transcript").notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }).defaultNow().notNull(),
  checksum: varchar("checksum", { length: 128 }).notNull()
});
export const simulationEvents = pgTable("simulation_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  sittingId: uuid("sitting_id").references(() => sittings.id),
  eventType: varchar("event_type", { length: 80 }).notNull(),
  payload: jsonb("payload").$type<Record<string, unknown>>().notNull(),
  idempotencyKey: varchar("idempotency_key", { length: 180 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, t => [uniqueIndex("simulation_events_idempotency_idx").on(t.idempotencyKey)]);
export const constitutionalRules = pgTable("constitutional_rules", {
  id: uuid("id").defaultRandom().primaryKey(),
  ruleKey: varchar("rule_key", { length: 120 }).notNull(),
  version: integer("version").notNull(),
  status: varchar("status", { length: 30 }).notNull().default("proposed"),
  ruleValue: jsonb("rule_value").$type<Record<string, unknown>>().notNull(),
  effectiveFrom: timestamp("effective_from", { withTimezone: true }).defaultNow().notNull(),
  effectiveTo: timestamp("effective_to", { withTimezone: true })
});
