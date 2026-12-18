import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SectionHeading from "./SectionHeading";

describe("SectionHeading", () => {
  it("renders eyebrow, title, and description", () => {
    render(
      <SectionHeading
        eyebrow="ABOUT US"
        title="Good ideas matter."
        text="We build thoughtful products."
      />,
    );

    expect(screen.getByText("ABOUT US")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Good ideas matter." }),
    ).toBeInTheDocument();
    expect(screen.getByText("We build thoughtful products.")).toBeInTheDocument();
  });

  it("applies light class when light prop is true", () => {
    const { container } = render(
      <SectionHeading eyebrow="" title="Light heading" light />,
    );
    expect(container.firstChild).toHaveClass("section-heading-light");
  });
});
