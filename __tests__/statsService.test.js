import { expect } from "@jest/globals";
import { jest } from "@jest/globals";

const alice = { id: "alice-id", role: "member" };
const admin = { id: "admin-id", role: "admin" };

jest.unstable_mockModule("../repositories/divesRepository.js", () => ({
  getAll: jest.fn(),
}));

jest.unstable_mockModule("../repositories/buddiesRepository.js", () => ({
  getAll: jest.fn(),
}));

const { getStats } = await import("../services/statsService.js");
const { getAll: getAllDives } = await import(
  "../repositories/divesRepository.js"
);
const { getAll: getAllBuddies } = await import(
  "../repositories/buddiesRepository.js"
);

test("getStats returns null dive statistics and numDives 0 when database returns 0 dives", async () => {
  getAllDives.mockResolvedValueOnce([]);
  getAllBuddies.mockResolvedValueOnce([
    { _id: "b1", name: "Bob", ownerId: "alice-id" },
    { _id: "b2", name: "Cara", ownerId: "alice-id" },
  ]);

  const stats = await getStats(alice);

  expect(stats).toStrictEqual({
    numDives: 0,
    numBuddies: 2,
    meanDepth: null,
    maximumDepth: null,
    minimumDepth: null,
    meanDiveTime: null,
    maximumDiveTime: null,
    minimumDiveTime: null,
    meanDecompressionTime: null,
    maximumDecompressionTime: null,
  });
});

test("getStats returns null for decompressionTime properties when no dives have decompressionTime", async () => {
  getAllDives.mockResolvedValueOnce([
    { _id: "d1", ownerId: "alice-id", diveTime: 40, maxDepth: 18 },
    {
      _id: "d2",
      ownerId: "alice-id",
      diveTime: 50,
      maxDepth: 24,
      decompressionTime: null,
    },
  ]);
  getAllBuddies.mockResolvedValueOnce([]);

  const stats = await getStats(alice);

  expect(stats.meanDecompressionTime).toBeNull();
  expect(stats.maximumDecompressionTime).toBeNull();
  expect(stats.numDives).toBe(2);
  expect(stats.meanDepth).toBe(21);
  expect(stats.maximumDepth).toBe(24);
  expect(stats.minimumDepth).toBe(18);
  expect(stats.meanDiveTime).toBe(45);
  expect(stats.maximumDiveTime).toBe(50);
  expect(stats.minimumDiveTime).toBe(40);
});

test("getStats computes all statistical figures and rounds means to the nearest integer", async () => {
  getAllDives.mockResolvedValueOnce([
    {
      _id: "d1",
      ownerId: "alice-id",
      diveTime: 31,
      maxDepth: 10,
      decompressionTime: 5,
    },
    {
      _id: "d2",
      ownerId: "alice-id",
      diveTime: 40,
      maxDepth: 15,
      decompressionTime: 8,
    },
    {
      _id: "d3",
      ownerId: "alice-id",
      diveTime: 44,
      maxDepth: 22,
      decompressionTime: 7,
    },
  ]);
  getAllBuddies.mockResolvedValueOnce([
    { _id: "b1", name: "Bob", ownerId: "alice-id" },
  ]);

  const stats = await getStats(alice);

  expect(stats).toStrictEqual({
    numDives: 3,
    numBuddies: 1,
    meanDepth: 16,
    maximumDepth: 22,
    minimumDepth: 10,
    meanDiveTime: 38,
    maximumDiveTime: 44,
    minimumDiveTime: 31,
    meanDecompressionTime: 7,
    maximumDecompressionTime: 8,
  });
});

test("getStats averages decompressionTime only across dives with a finite decompressionTime", async () => {
  getAllDives.mockResolvedValueOnce([
    {
      _id: "d1",
      ownerId: "alice-id",
      diveTime: 45,
      maxDepth: 20,
      decompressionTime: 4,
    },
    {
      _id: "d2",
      ownerId: "alice-id",
      diveTime: 45,
      maxDepth: 20,
      decompressionTime: 9,
    },
    {
      _id: "d3",
      ownerId: "alice-id",
      diveTime: 45,
      maxDepth: 20,
    },
    {
      _id: "d4",
      ownerId: "alice-id",
      diveTime: 45,
      maxDepth: 20,
      decompressionTime: Number.NaN,
    },
  ]);
  getAllBuddies.mockResolvedValueOnce([]);

  const stats = await getStats(alice);

  expect(stats.numDives).toBe(4);
  expect(stats.meanDecompressionTime).toBe(7);
  expect(stats.maximumDecompressionTime).toBe(9);
});

test("getStats only counts dives and buddies owned by the actor, including for admins", async () => {
  getAllDives.mockResolvedValueOnce([
    {
      _id: "d1",
      ownerId: { toString: () => "alice-id" },
      diveTime: 60,
      maxDepth: 35,
      decompressionTime: 10,
    },
    {
      _id: "d2",
      ownerId: { toString: () => "admin-id" },
      diveTime: 30,
      maxDepth: 12,
      decompressionTime: 2,
    },
  ]);
  getAllBuddies.mockResolvedValueOnce([
    { _id: "b1", name: "Alice Buddy", ownerId: { toString: () => "alice-id" } },
    { _id: "b2", name: "Admin Buddy", ownerId: { toString: () => "admin-id" } },
  ]);

  const stats = await getStats(admin);

  expect(stats).toStrictEqual({
    numDives: 1,
    numBuddies: 1,
    meanDepth: 12,
    maximumDepth: 12,
    minimumDepth: 12,
    meanDiveTime: 30,
    maximumDiveTime: 30,
    minimumDiveTime: 30,
    meanDecompressionTime: 2,
    maximumDecompressionTime: 2,
  });
});

test("getStats returns null dive statistics when dives exist in database but none belong to the actor", async () => {
  getAllDives.mockResolvedValueOnce([
    { _id: "d1", ownerId: "other-user", diveTime: 45, maxDepth: 20 },
  ]);
  getAllBuddies.mockResolvedValueOnce([
    { _id: "b1", name: "Other Buddy", ownerId: "other-user" },
  ]);

  const stats = await getStats(alice);

  expect(stats).toStrictEqual({
    numDives: 0,
    numBuddies: 0,
    meanDepth: null,
    maximumDepth: null,
    minimumDepth: null,
    meanDiveTime: null,
    maximumDiveTime: null,
    minimumDiveTime: null,
    meanDecompressionTime: null,
    maximumDecompressionTime: null,
  });
});
