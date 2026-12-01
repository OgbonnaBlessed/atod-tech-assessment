import { ValidationError } from "yup";
import { describe, expect, it } from "vitest";

import { createPostSchema } from "@/lib/validation/post";

/** Runs the schema and returns every error message, grouped by field. */
async function validate(values: Record<string, unknown>) {
  try {
    await createPostSchema.validate(values, { abortEarly: false });
    return {} as Record<string, string[]>;
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error;

    const messages: Record<string, string[]> = {};
    for (const inner of error.inner) {
      const field = inner.path ?? "";
      (messages[field] ??= []).push(inner.message);
    }
    return messages;
  }
}

const valid = {
  title: "A valid title",
  body: "A body that is long enough",
  userId: 3,
};

describe("createPostSchema", () => {
  it("accepts a valid post", async () => {
    expect(await validate(valid)).toEqual({});
  });

  it("accepts the boundary values", async () => {
    expect(
      await validate({ title: "abc", body: "1234567890", userId: 1 }),
    ).toEqual({});
    expect(
      await validate({
        title: "a".repeat(100),
        body: "1234567890",
        userId: 10,
      }),
    ).toEqual({});
  });

  describe("title", () => {
    it("is required", async () => {
      expect((await validate({ ...valid, title: "" })).title).toContain(
        "Title is required",
      );
    });

    it("treats whitespace-only input as empty", async () => {
      expect((await validate({ ...valid, title: "    " })).title).toContain(
        "Title is required",
      );
    });

    it("must be at least 3 characters", async () => {
      expect((await validate({ ...valid, title: "ab" })).title).toContain(
        "Title must be at least 3 characters",
      );
    });

    it("must be at most 100 characters", async () => {
      expect(
        (await validate({ ...valid, title: "a".repeat(101) })).title,
      ).toContain("Title must be at most 100 characters");
    });
  });

  describe("body", () => {
    it("is required", async () => {
      expect((await validate({ ...valid, body: "" })).body).toContain(
        "Body is required",
      );
    });

    it("must be at least 10 characters", async () => {
      // 9 characters
      expect((await validate({ ...valid, body: "too short" })).body).toContain(
        "Body must be at least 10 characters",
      );
    });
  });

  describe("userId", () => {
    it("is required when left empty", async () => {
      expect((await validate({ ...valid, userId: "" })).userId).toContain(
        "User ID is required",
      );
    });

    it.each([0, -1, 11, 100])("rejects %s as out of range", async (userId) => {
      expect((await validate({ ...valid, userId })).userId).toContain(
        "User ID must be between 1 and 10",
      );
    });

    it("rejects decimals", async () => {
      expect((await validate({ ...valid, userId: 1.5 })).userId).toContain(
        "User ID must be a whole number",
      );
    });

    it("accepts a numeric string, as typed into the input", async () => {
      expect(await validate({ ...valid, userId: "7" })).toEqual({});
    });
  });

  it("reports every invalid field at once", async () => {
    const errors = await validate({ title: "", body: "", userId: "" });
    expect(Object.keys(errors).sort()).toEqual(["body", "title", "userId"]);
  });
});
