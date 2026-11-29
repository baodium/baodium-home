import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { Table } from "./Table";

afterEach(() => cleanup());

const rows = [
  { id: "2", name: "Bravo" },
  { id: "1", name: "Alpha" },
  { id: "3", name: "Charlie" },
];

describe("Table", () => {
  it("sorts by header click", async () => {
    const user = userEvent.setup();
    render(
      <Table
        rows={rows}
        rowKey={(row) => row.id}
        columns={[
          {
            id: "name",
            header: "Name",
            sortable: true,
            sortValue: (row) => row.name,
            cell: (row) => row.name,
          },
        ]}
      />,
    );

    const body = screen.getAllByRole("row").slice(1);
    expect(within(body[0]!).getByText("Bravo")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: /Name/ }));
    const asc = screen.getAllByRole("row").slice(1);
    expect(within(asc[0]!).getByText("Alpha")).toBeTruthy();
    expect(within(asc[2]!).getByText("Charlie")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: /Name/ }));
    const desc = screen.getAllByRole("row").slice(1);
    expect(within(desc[0]!).getByText("Charlie")).toBeTruthy();
  });
});
