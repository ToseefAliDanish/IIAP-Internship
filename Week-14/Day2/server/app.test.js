import { describe, test, expect, beforeEach } from "vitest";
import request from "supertest";

import { app } from "./app.js";
import { resetDatabase } from "./store.js";

describe("Airport IT Service Desk API", () => {

  beforeEach(() => {
    resetDatabase();
  });

  test("should login with correct credentials", async () => {
    const response = await request(app)
      .post("/api/login")
      .send({
        username: "admin",
        password: "admin123"
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.token).toBe("demo-token");
  });

  test("should reject incorrect login", async () => {
    const response = await request(app)
      .post("/api/login")
      .send({
        username: "admin",
        password: "wrong"
      });

    expect(response.status).toBe(401);
  });

  test("should reject unauthorized requests", async () => {
    const response = await request(app)
      .get("/api/records");

    expect(response.status).toBe(401);
  });

  test("should create a support ticket", async () => {
    const response = await request(app)
      .post("/api/records")
      .set("Authorization", "Bearer demo-token")
      .send({
        title: "Boarding printer not working",
        description: "Printer at check-in counter 5 is offline."
      });

    expect(response.status).toBe(201);

    expect(response.body.title)
      .toBe("Boarding printer not working");

    expect(response.body.status).toBe("Open");
  });

  test("should return all saved tickets", async () => {
    await request(app)
      .post("/api/records")
      .set("Authorization", "Bearer demo-token")
      .send({
        title: "Network issue",
        description: "Network connection unavailable."
      });

    const response = await request(app)
      .get("/api/records")
      .set("Authorization", "Bearer demo-token");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
  });

  test("should reject ticket without title", async () => {
    const response = await request(app)
      .post("/api/records")
      .set("Authorization", "Bearer demo-token")
      .send({
        description: "Printer is not working."
      });

    expect(response.status).toBe(400);
  });

});