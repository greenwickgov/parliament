export const partySeed = [
  "Labor", "Teal Conservative", "Liberal", "Foster Progressive",
  "Green Party", "Independent Union", "Independent"
] as const;

export const policyAreas = [
  "economy", "healthcare", "education", "infrastructure", "defence",
  "home_affairs", "environment", "technology_ai", "justice",
  "foreign_affairs", "public_services", "constitutional_reform"
] as const;

// Do not populate actual MP identities or positions from assumptions.
// Import verified names, affiliations and political positions through the admin interface.
export const chamberSeed = [
  { code: "house_of_representatives", name: "House of Representatives", configuredSeats: 43, constitutionalStatus: "established" },
  { code: "middle_house", name: "Middle House", configuredSeats: 12, constitutionalStatus: "proposed" }
] as const;
