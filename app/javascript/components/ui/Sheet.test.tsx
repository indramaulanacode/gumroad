// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import * as React from "react";
import { afterEach, describe, expect, it } from "vitest";

import { Sheet, SheetHeader } from "$app/components/ui/Sheet";

afterEach(cleanup);

describe("Sheet", () => {
  it("marks the default non-modal sheet as non-modal", () => {
    render(
      <Sheet open>
        <SheetHeader>Details</SheetHeader>
      </Sheet>,
    );

    expect(screen.getByRole("dialog").getAttribute("aria-modal")).toBe("false");
  });

  it("marks a modal sheet as modal", () => {
    render(
      <Sheet open modal>
        <SheetHeader>Details</SheetHeader>
      </Sheet>,
    );

    expect(screen.getByRole("dialog").getAttribute("aria-modal")).toBe("true");
  });
});
