import { beforeAll, afterEach, afterAll } from "@jest/globals";
import { connect, clearDatabase, closeDatabase } from "./helpers/testdb.js";

beforeAll(async () => {
  await connect();
});

afterEach(async () => {
  await clearDatabase();
});

afterAll(async () => {
  await closeDatabase();
});
