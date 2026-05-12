import { describe, expect, it } from "vitest";
import { useAuthStore } from "../lib/authStore";

describe("auth store", () => {
  it("stores and clears session", () => {
    useAuthStore.getState().setSession({ accessToken: "t", user: { role: "ADMIN" } });
    expect(useAuthStore.getState().user.role).toBe("ADMIN");
    useAuthStore.getState().clearSession();
    expect(useAuthStore.getState().user).toBeNull();
  });
});
