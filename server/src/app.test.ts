import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as dbConfig from "./config/db.js";
import { ContactEnquiry } from "./models/ContactEnquiry.js";
import { createApp } from "./app.js";

describe("Build by Ashu API", () => {
  const app = createApp();

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("GET /api/health returns healthy status without exposing secrets", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.status).toBe("healthy");
    expect(res.body.mongoUri).toBeUndefined();
    expect(res.body.smtp).toBeUndefined();
  });

  it("POST /api/contact rejects missing required fields", async () => {
    const res = await request(app).post("/api/contact").send({});
    expect(res.status).toBe(400);
    expect(res.body.ok).toBe(false);
    expect(Array.isArray(res.body.errors)).toBe(true);
    expect(res.body.errors.length).toBeGreaterThanOrEqual(3);
  });

  it("POST /api/contact rejects invalid email address", async () => {
    const res = await request(app).post("/api/contact").send({
      name: "Priya Sharma",
      email: "not-an-email",
      category: "AI",
      message: "Looking for a short-form AI tool walkthrough video.",
    });
    expect(res.status).toBe(400);
    expect(res.body.ok).toBe(false);
    expect(res.body.errors.some((e: { field: string }) => e.field === "email")).toBe(true);
  });

  it("POST /api/contact rejects oversized message payloads", async () => {
    const res = await request(app).post("/api/contact").send({
      name: "Priya Sharma",
      email: "priya@example.com",
      category: "SaaS",
      message: "a".repeat(2500),
    });
    expect(res.status).toBe(400);
    expect(res.body.ok).toBe(false);
  });

  it("POST /api/contact silently discards honeypot spam without saving", async () => {
    const createSpy = vi.spyOn(ContactEnquiry, "create");
    const res = await request(app).post("/api/contact").send({
      name: "Spam Bot",
      email: "bot@example.com",
      category: "Tech",
      message: "Buy cheap links right now at this shady website.",
      website: "https://spam.invalid",
    });
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(createSpy).not.toHaveBeenCalled();
  });

  it("POST /api/contact returns safe 503 when database is unavailable", async () => {
    vi.spyOn(dbConfig, "isDatabaseConnected").mockReturnValue(false);
    const res = await request(app).post("/api/contact").send({
      name: "Rohan Verma",
      email: "rohan@brand.io",
      company: "BrandIO",
      category: "SaaS",
      message: "We would love a 45-second SaaS walkthrough video in English.",
    });
    expect(res.status).toBe(503);
    expect(res.body.ok).toBe(false);
    expect(res.body.message).toContain("talk.to.asy@gmail.com");
  });

  it("POST /api/contact saves valid enquiry when database is connected", async () => {
    vi.spyOn(dbConfig, "isDatabaseConnected").mockReturnValue(true);
    const fakeDoc = { _id: "676500000000000000000001" };
    const createSpy = vi
      .spyOn(ContactEnquiry, "create")
      .mockResolvedValue(fakeDoc as never);

    const res = await request(app).post("/api/contact").send({
      name: "Rohan Verma",
      email: "ROHAN@Brand.io",
      company: "BrandIO",
      category: "AI",
      message: "We would love a clear 45-second AI product demo in Hinglish.",
      website: "",
    });

    expect(res.status).toBe(201);
    expect(res.body.ok).toBe(true);
    expect(res.body.id).toBe("676500000000000000000001");
    expect(createSpy).toHaveBeenCalledWith({
      name: "Rohan Verma",
      email: "rohan@brand.io",
      company: "BrandIO",
      category: "AI",
      message: "We would love a clear 45-second AI product demo in Hinglish.",
      status: "new",
    });
  });

  it("POST /api/contact returns safe 500 if database write throws", async () => {
    vi.spyOn(dbConfig, "isDatabaseConnected").mockReturnValue(true);
    vi.spyOn(ContactEnquiry, "create").mockRejectedValue(
      new Error("secret internal connection detail")
    );

    const res = await request(app).post("/api/contact").send({
      name: "Rohan Verma",
      email: "rohan@brand.io",
      category: "Travel",
      message: "We are launching a trip planner app and want a UGC demo.",
    });

    expect(res.status).toBe(500);
    expect(res.body.ok).toBe(false);
    expect(res.body.message).not.toContain("secret internal connection detail");
  });

  it("rejects malformed JSON safely", async () => {
    const res = await request(app)
      .post("/api/contact")
      .set("Content-Type", "application/json")
      .send("{bad json");
    expect(res.status).toBe(400);
    expect(res.body.ok).toBe(false);
  });

  it("returns 404 for unknown API endpoints", async () => {
    const res = await request(app).get("/api/does-not-exist");
    expect(res.status).toBe(404);
    expect(res.body.ok).toBe(false);
  });
});
