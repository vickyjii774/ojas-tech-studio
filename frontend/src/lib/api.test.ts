import { describe, expect, it, vi, afterEach } from "vitest";
import { api } from "./api";

describe("api helper", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns parsed JSON on successful responses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ ok: true, items: [1, 2] }),
      }),
    );

    const data = await api<{ ok: boolean; items: number[] }>("/public/services");
    expect(data).toEqual({ ok: true, items: [1, 2] });
  });

  it("throws server error message on non-ok response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ message: "Invalid email or password." }),
      }),
    );

    await expect(api("/auth/login", { method: "POST" })).rejects.toThrow(
      "Invalid email or password.",
    );
  });

  it("throws helpful error when fetch rejects", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("ECONNREFUSED")));

    await expect(api("/public/home")).rejects.toThrow(/Cannot reach the Ojas API/);
  });
});
