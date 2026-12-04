import { afterEach, describe, expect, it, vi } from "vitest";
import type { Request, Response } from "express";
import { careerAgentRouter } from "./careerAgent";

const context = {
  name: "Demo Student",
  track: "Frontend developer",
  skills: ["React"],
  completed: ["HTML & CSS foundations"],
  nextMilestone: "JavaScript essentials",
  project: "Responsive community hub",
  projectCount: 1,
  projectEvidence: [
    { title: "Campus map", description: "A searchable accessible campus map." },
  ],
  completedLearning: ["Learn React"],
  savedRoles: ["Junior UI Builder (Demo)"],
  savedOpportunities: [],
  bio: "Learning by building.",
};
function caller() {
  return careerAgentRouter.createCaller({
    req: { ip: "career-test" } as Request,
    res: {} as Response,
    user: null,
  });
}
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
describe("connected career agent", () => {
  it("sends actual project and learning evidence to the AI service", async () => {
    vi.stubEnv("MANUS_API_URL", "https://example.invalid");
    vi.stubEnv("MANUS_API_KEY", "test-only");
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(
          JSON.stringify({
            choices: [{ message: { content: "Build on your campus map." } }],
          }),
          { status: 200 }
        )
      );
    vi.stubGlobal("fetch", fetchMock);
    const result = await caller().chat({
      messages: [{ role: "user", content: "What's next?" }],
      context,
    });
    expect(result.content).toBe("Build on your campus map.");
    const payload = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(payload.messages[0].content).toContain("Campus map");
    expect(payload.messages[0].content).toContain("Learn React");
    expect(payload.messages[0].content).toContain("self-reported");
  });
  it("rejects oversized project evidence before calling AI", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(
      caller().chat({
        messages: [{ role: "user", content: "Help" }],
        context: {
          ...context,
          projectEvidence: [{ title: "X".repeat(101), description: "Example" }],
        },
      })
    ).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("returns a recoverable error when AI returns no text", async () => {
    vi.stubEnv("MANUS_API_URL", "https://example.invalid");
    vi.stubEnv("MANUS_API_KEY", "test-only");
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          new Response(JSON.stringify({ choices: [] }), { status: 200 })
        )
    );
    await expect(
      caller().chat({ messages: [{ role: "user", content: "Help" }], context })
    ).rejects.toThrow(/please retry/i);
  });
});
