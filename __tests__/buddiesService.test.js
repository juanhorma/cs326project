import { expect } from "@jest/globals";
import { jest } from "@jest/globals";

jest.unstable_mockModule("../repositories/buddiesRepository.js", () => ({
  isValidId: jest.fn(() => true),
  getAll: jest.fn(),
  findById: jest.fn(),
  create: jest.fn((data) => ({ _id: "fake-id", ...data })),
  updateById: jest.fn(),
  removeById: jest.fn(),
}));

const { listBuddies, createBuddy, updateBuddy, deleteBuddy, getBuddyById, getBuddyForEdit } =
  await import("../services/buddiesService.js");

const { toBuddyDto } = await import("../dtos/buddyDto.js");

const { getAll, findById, create, updateById, removeById } = await import(
  "../repositories/buddiesRepository.js"
);

test("listBuddies returns buddy DTO for all existing buddies in the repository", async () => {
  const buddyList = [
    {
      _id: "1",
      name: "Alice",
      certification: "Open Water",
      email: "alice@example.com",
    },
    {
      _id: "2",
      name: "Bob",
      certification: "Advanced",
      email: "bob@example.com",
    },
  ];
  getAll.mockResolvedValueOnce(buddyList);

  const buddies = await listBuddies({ id: "admin-id", role: "admin" });

  expect(buddies.length).toBe(2);
  for (let i = 0; i < 2; i++) {
    expect(buddies[i]).toStrictEqual(toBuddyDto(buddyList[i]));
  }
});

test("listBuddies returns empty list if repository is empty (contains no buddies)", async () => {
  getAll.mockResolvedValueOnce([]);

  const buddies = await listBuddies({ id: "admin-id", role: "admin" });

  expect(buddies.length).toBe(0);
});

test("createBuddy rejects on missing body", async () => {
  const result = await createBuddy(undefined);

  expect(result).toHaveProperty("ok", false);
  expect(result.error).toHaveProperty("status", 400);
  expect(result.error).toHaveProperty("message", "name is required");
});

test("createBuddy rejects on missing or empty or non-string or excesive-length buddy name", async () => {
  const missingResult = await createBuddy({});
  expect(missingResult).toHaveProperty("ok", false);
  expect(missingResult.error).toHaveProperty("status", 400);
  expect(missingResult.error).toHaveProperty("message", "name is required");

  const emptyResult = await createBuddy({ name: "" });
  expect(emptyResult).toHaveProperty("ok", false);
  expect(emptyResult.error).toHaveProperty("status", 400);
  expect(emptyResult.error).toHaveProperty("message", "name is required");

  const whitespaceResult = await createBuddy({ name: "   " });
  expect(whitespaceResult).toHaveProperty("ok", false);
  expect(whitespaceResult.error).toHaveProperty("status", 400);
  expect(whitespaceResult.error).toHaveProperty("message", "name is required");

  const nonStringResult = await createBuddy({ name: 123 });
  expect(nonStringResult).toHaveProperty("ok", false);
  expect(nonStringResult.error).toHaveProperty("status", 400);
  expect(nonStringResult.error).toHaveProperty("message", "name is required");

  const excessiveLengthResult = await createBuddy({
    name: "a".repeat(101),
  });
  expect(excessiveLengthResult).toHaveProperty("ok", false);
  expect(excessiveLengthResult.error).toHaveProperty("status", 400);
  expect(excessiveLengthResult.error).toHaveProperty(
    "message",
    "name must be 100 characters or fewer",
  );
});

test("createBuddy rejects on non-string certification", async () => {
  const result = await createBuddy({
    name: "John Doe",
    certification: 123,
  });

  expect(result).toHaveProperty("ok", false);
  expect(result.error).toHaveProperty("status", 400);
  expect(result.error).toHaveProperty("message", "certification must be text");
});

test("createBuddy rejects on non-string email or email non-compliant with email pattern", async () => {
  const nonStringResult = await createBuddy({
    name: "John Doe",
    email: 123,
  });
  expect(nonStringResult).toHaveProperty("ok", false);
  expect(nonStringResult.error).toHaveProperty("status", 400);
  expect(nonStringResult.error).toHaveProperty("message", "email must be text");

  const nonCompliantResult = await createBuddy({
    name: "John Doe",
    email: "invalid-email",
  });
  expect(nonCompliantResult).toHaveProperty("ok", false);
  expect(nonCompliantResult.error).toHaveProperty("status", 400);
  expect(nonCompliantResult.error).toHaveProperty(
    "message",
    "email must be a valid email address",
  );
});

test("createBuddy rejects on an already existing buddy with a 409-shaped error", async () => {
  getAll.mockResolvedValueOnce([
    {
      _id: "1",
      ownerId: "alice-id",
      name: "John Doe",
      certification: "Open Water",
      email: "john@example.com",
    },
  ]);

  const result = await createBuddy(
    {
      name: "John Doe",
      certification: "Advanced",
      email: "johndoe@example.com",
    },
    { id: "alice-id", role: "member" },
  );

  expect(result).toHaveProperty("ok", false);
  expect(result.error).toHaveProperty("status", 409);
  expect(result.error).toHaveProperty(
    "message",
    'a dive buddy named "John Doe" already exists',
  );
});

test("createBuddy rejects an already existing buddy case-insensitively with a 409-shaped error", async () => {
  getAll.mockResolvedValueOnce([
    {
      _id: "1",
      ownerId: "alice-id",
      name: "John Doe",
      certification: "Open Water",
      email: "john@example.com",
    },
  ]);

  const result = await createBuddy(
    {
      name: "jOhN dOe",
      certification: "Advanced",
      email: "johndoe@example.com",
    },
    { id: "alice-id", role: "member" },
  );

  expect(result).toHaveProperty("ok", false);
  expect(result.error).toHaveProperty("status", 409);
  expect(result.error).toHaveProperty(
    "message",
    'a dive buddy named "jOhN dOe" already exists',
  );
});

test("createBuddy allows creating a buddy with the same name as another user's buddy", async () => {
  const buddyData = {
    name: "John Doe",
    certification: "Advanced",
    email: "johndoe@example.com",
  };
  getAll.mockResolvedValueOnce([
    {
      _id: "1",
      ownerId: "bob-id",
      name: "John Doe",
      certification: "Open Water",
      email: "john@example.com",
    },
  ]);
  create.mockResolvedValueOnce({
    _id: "fake-id",
    ownerId: "alice-id",
    ...buddyData,
  });

  const result = await createBuddy(buddyData, {
    id: "alice-id",
    role: "member",
  });

  expect(result).toHaveProperty("ok", true);
  expect(result.value).toStrictEqual(
    toBuddyDto({
      _id: "fake-id",
      ...buddyData,
    }),
  );
});

test("createBuddy returns a buddy DTO if all buddy data fields are successful", async () => {
  const buddyData = {
    name: "Jane Doe",
    certification: "Rescue Diver",
    email: "jane@example.com",
  };
  getAll.mockResolvedValueOnce([]);
  create.mockResolvedValueOnce({
    _id: "fake-id",
    ...buddyData,
  });

  const result = await createBuddy(buddyData, {
    id: "alice-id",
    role: "member",
  });

  expect(result).toHaveProperty("ok", true);
  expect(result.value).toStrictEqual(
    toBuddyDto({
      _id: "fake-id",
      ...buddyData,
    }),
  );
});

test("updateBuddy checks name uniqueness only among buddies owned by actor", async () => {
  const alice = { id: "alice-id", role: "member" };
  const existing = {
    _id: "1",
    ownerId: "alice-id",
    name: "Jane Doe",
    certification: "",
    email: "",
  };

  findById.mockResolvedValueOnce(existing);
  getAll.mockResolvedValueOnce([
    existing,
    { _id: "2", ownerId: "bob-id", name: "John Doe" },
  ]);
  updateById.mockResolvedValueOnce({ ...existing, name: "John Doe" });

  const allowed = await updateBuddy("1", { name: "John Doe" }, alice);
  expect(allowed).toHaveProperty("ok", true);
  expect(allowed.value.name).toBe("John Doe");

  findById.mockResolvedValueOnce(existing);
  getAll.mockResolvedValueOnce([
    existing,
    { _id: "3", ownerId: "alice-id", name: "Sam" },
  ]);

  const conflict = await updateBuddy("1", { name: "sam" }, alice);
  expect(conflict).toHaveProperty("ok", false);
  expect(conflict.error).toHaveProperty("status", 409);
});

test("getBuddyById returns a 404 or 403-shaped error when the buddy is missing or actor lacks permission", async () => {
  findById.mockResolvedValueOnce(null);

  const missingResult = await getBuddyById("non-existent-id", {
    id: "juan-id",
    role: "member",
  });
  expect(missingResult).toHaveProperty("ok", false);
  expect(missingResult.error).toHaveProperty("status", 404);
  expect(missingResult.error).toHaveProperty("message", "Buddy not found");

  findById.mockResolvedValueOnce({
    _id: "1",
    ownerId: "juan-id",
    name: "Jane Doe",
    certification: "Rescue Diver",
    email: "jane@example.com",
  });

  const forbiddenResult = await getBuddyById("1", {
    id: "bob-id",
    role: "member",
  });
  expect(forbiddenResult).toHaveProperty("ok", false);
  expect(forbiddenResult.error).toHaveProperty("status", 403);
  expect(forbiddenResult.error).toHaveProperty(
    "message",
    "You do not have permission to see this buddy",
  );
});

test("getBuddyById returns a DTO of the existing buddy for the owner", async () => {
  const fakeBuddy = {
    _id: "1",
    ownerId: "juan-id",
    name: "Jane Doe",
    certification: "Rescue Diver",
    email: "jane@example.com",
  };
  findById.mockResolvedValueOnce(fakeBuddy);

  const result = await getBuddyById("1", { id: "juan-id", role: "member" });

  expect(result).toHaveProperty("ok", true);
  expect(result.value).toStrictEqual(toBuddyDto(fakeBuddy));
});

test("getBuddyForEdit returns a 404 or 403-shaped error when the buddy is missing or actor lacks permission", async () => {
  findById.mockResolvedValueOnce(null);

  const missingResult = await getBuddyForEdit("non-existent-id", {
    id: "juan-id",
    role: "member",
  });
  expect(missingResult).toHaveProperty("ok", false);
  expect(missingResult.error).toHaveProperty("status", 404);
  expect(missingResult.error).toHaveProperty("message", "Buddy not found");

  findById.mockResolvedValueOnce({
    _id: "1",
    ownerId: "juan-id",
    name: "Jane Doe",
    certification: "Rescue Diver",
    email: "jane@example.com",
  });

  const forbiddenResult = await getBuddyForEdit("1", {
    id: "bob-id",
    role: "member",
  });
  expect(forbiddenResult).toHaveProperty("ok", false);
  expect(forbiddenResult.error).toHaveProperty("status", 403);
  expect(forbiddenResult.error).toHaveProperty(
    "message",
    "You do not have permission to modify this buddy",
  );
});

test("getBuddyForEdit returns a DTO of the existing buddy for the owner", async () => {
  const fakeBuddy = {
    _id: "1",
    ownerId: "juan-id",
    name: "Jane Doe",
    certification: "Rescue Diver",
    email: "jane@example.com",
  };
  findById.mockResolvedValueOnce(fakeBuddy);

  const result = await getBuddyForEdit("1", { id: "juan-id", role: "member" });

  expect(result).toHaveProperty("ok", true);
  expect(result.value).toStrictEqual(toBuddyDto(fakeBuddy));
});

test("deleteBuddy returns 404 or 403 without deleting when buddy is missing or actor lacks permission", async () => {
  removeById.mockClear();
  findById.mockResolvedValueOnce(null);
  const missingResult = await deleteBuddy("non-existent-id", {
    id: "juan-id",
    role: "member",
  });
  expect(missingResult).toHaveProperty("ok", false);
  expect(missingResult.error).toHaveProperty("status", 404);

  findById.mockResolvedValueOnce({
    _id: "1",
    ownerId: "juan-id",
    name: "Jane Doe",
  });
  const forbiddenResult = await deleteBuddy("1", {
    id: "bob-id",
    role: "member",
  });
  expect(forbiddenResult).toHaveProperty("ok", false);
  expect(forbiddenResult.error).toHaveProperty("status", 403);
  expect(removeById).not.toHaveBeenCalled();
});

test("deleteBuddy deletes the buddy and returns ok for the owner", async () => {
  removeById.mockClear();
  findById.mockResolvedValueOnce({
    _id: "1",
    ownerId: "juan-id",
    name: "Jane Doe",
  });

  const result = await deleteBuddy("1", { id: "juan-id", role: "member" });

  expect(result).toHaveProperty("ok", true);
  expect(result.value).toBeNull();
  expect(removeById).toHaveBeenCalledWith("1");
});
