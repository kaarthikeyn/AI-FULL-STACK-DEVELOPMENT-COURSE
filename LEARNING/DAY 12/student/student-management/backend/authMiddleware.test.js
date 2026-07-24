import { describe, it, expect, beforeAll } from "@jest/globals";
import "dotenv/config";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import request from "supertest";
import app from "./app.js";
describe("requiredAuth", () => {
  let token;
  beforeAll(async () => {
  const fteacherId=new mongoose.Types.ObjectId();
  token = jwt.sign({ teacherId: fteacherId.toString() }, process.env.JWT_SECRET); });
  it("block a request with no token", async () => {  
    const res = await request(app).get("/students");
    expect(res.status).toBe(401); });
  it("allows a request with a valid token", async () => {
    const res = await request(app)
      .get("/students")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
  }); });

