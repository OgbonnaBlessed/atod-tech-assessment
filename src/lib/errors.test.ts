import { AxiosError, type AxiosResponse } from "axios";
import { describe, expect, it } from "vitest";

import { getErrorMessage } from "@/lib/errors";

describe("getErrorMessage", () => {
  it("explains timeouts", () => {
    const error = new AxiosError("timeout", "ECONNABORTED");
    expect(getErrorMessage(error)).toMatch(/too long/i);
  });

  it("explains network failures (no response)", () => {
    const error = new AxiosError("Network Error", "ERR_NETWORK");
    expect(getErrorMessage(error)).toMatch(/couldn't reach the server/i);
  });

  it("explains server errors", () => {
    const response = { status: 500 } as AxiosResponse;
    const error = new AxiosError("boom", "ERR_BAD_RESPONSE", undefined, undefined, response);
    expect(getErrorMessage(error)).toMatch(/server ran into a problem/i);
  });

  it("includes the status for other HTTP errors", () => {
    const response = { status: 404 } as AxiosResponse;
    const error = new AxiosError("nope", "ERR_BAD_REQUEST", undefined, undefined, response);
    expect(getErrorMessage(error)).toContain("404");
  });

  it("falls back to a plain Error's message", () => {
    expect(getErrorMessage(new Error("custom"))).toBe("custom");
  });

  it("falls back to a generic message for unknown values", () => {
    expect(getErrorMessage("???")).toMatch(/something went wrong/i);
  });
});
