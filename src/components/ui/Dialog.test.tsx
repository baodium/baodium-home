import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { Dialog } from "./Dialog";

afterEach(() => cleanup());

function Demo() {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <button type="button" onClick={() => setOpen(true)}>
        Launch
      </button>
      <Dialog open={open} onOpenChange={setOpen} title="Confirm">
        Dialog body
      </Dialog>
    </div>
  );
}

describe("Dialog", () => {
  it("renders when open and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<Demo />);
    expect(screen.getByRole("dialog", { name: "Confirm" })).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("closes via the close button", async () => {
    const user = userEvent.setup();
    render(<Demo />);
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
