import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { Tooltip } from "./Tooltip";

afterEach(() => cleanup());

describe("Tooltip", () => {
  it("shows content on focus and hover", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="Helpful tip">
        <button type="button">Target</button>
      </Tooltip>,
    );

    expect(screen.queryByRole("tooltip")).toBeNull();
    await user.hover(screen.getByRole("button", { name: "Target" }));
    expect(screen.getByRole("tooltip").textContent).toBe("Helpful tip");
    await user.unhover(screen.getByRole("button", { name: "Target" }));
    expect(screen.queryByRole("tooltip")).toBeNull();

    await user.tab();
    expect(screen.getByRole("tooltip").textContent).toBe("Helpful tip");
  });
});
