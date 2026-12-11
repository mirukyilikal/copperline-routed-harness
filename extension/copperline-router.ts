import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const BUDGET_PROVIDER = "openrouter";
const BUDGET_MODEL = "openai/gpt-6-luna";

const STRONG_PROVIDER = "google";
const STRONG_MODEL = "gemini-4-hydrogen";

function getMessageText(message: any): string {
  if (typeof message.content === "string") {
    return message.content;
  }

  if (Array.isArray(message.content)) {
    return message.content
      .filter((part: any) => part.type === "text")
      .map((part: any) => part.text)
      .join(" ");
  }

  return "";
}

function requiresStrongModel(text: string): boolean {
  const complexTaskPatterns = [
    /\barchitecture\b/i,
    /\brefactor\b/i,
    /\bdebug(ging)?\b/i,
    /\bsecurity\b/i,
    /\bauthentication\b/i,
    /\bauthorization\b/i,
    /\bproduction\b/i,
    /\bdatabase migration\b/i,
    /\bmultiple files\b/i,
    /\bperformance optimization\b/i,
    /\bcomplex\b/i,
    /\broot cause\b/i,
  ];

  return (
    text.length > 1800 ||
    complexTaskPatterns.some((pattern) => pattern.test(text))
  );
}

export default function (pi: ExtensionAPI) {
  pi.registerVirtualModel({
    provider: "copperline",
    id: "auto",
    name: "Copperline Auto Router",
    thinkingLevels: ["low", "high"],

    route(request, ctx) {
      const budgetModel = ctx.modelRegistry.find(
        BUDGET_PROVIDER,
        BUDGET_MODEL,
      );

      const strongModel = ctx.modelRegistry.find(
        STRONG_PROVIDER,
        STRONG_MODEL,
      );

      if (!budgetModel || !strongModel) {
        throw new Error(
          "Copperline Router: a required physical model is unavailable.",
        );
      }

      // Keep the same model for tool follow-ups.
      if (request.reason === "continuation" && request.previous) {
        return {
          model: request.previous.model,
          thinkingLevel: request.previous.thinkingLevel ?? "low",
        };
      }

      // Escalate to the strong model if the budget model fails.
      if (request.reason === "retry" && request.failed) {
        const failedModel = request.failed.model;

        if (
          failedModel.provider === BUDGET_PROVIDER &&
          failedModel.id === BUDGET_MODEL
        ) {
          return {
            model: strongModel,
            thinkingLevel: "high",
            state: {
              tier: "strong",
              reason: "budget_model_failed",
            },
          };
        }

        return {
          model: failedModel,
          thinkingLevel: request.failed.thinkingLevel ?? "high",
        };
      }

      // Read the latest user message to estimate task complexity.
      const latestUserMessage = [...request.messages]
        .reverse()
        .find((message: any) => message.role === "user");

      const taskText = latestUserMessage
        ? getMessageText(latestUserMessage)
        : "";

      if (requiresStrongModel(taskText)) {
        return {
          model: strongModel,
          thinkingLevel: "high",
          state: {
            tier: "strong",
            reason: "complex_or_sensitive_task",
          },
        };
      }

      return {
        model: budgetModel,
        thinkingLevel: "low",
        state: {
          tier: "budget",
          reason: "routine_task",
        },
      };
    },
  });
}
