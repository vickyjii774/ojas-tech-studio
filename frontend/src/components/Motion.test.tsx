import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  LetterReveal,
  Reveal,
  HeroMotion,
  SplitTextReveal,
  ScrollProgressBar,
} from "./Motion";

describe("Motion components", () => {
  it("renders LetterReveal with accessible aria-label and individual character spans", () => {
    render(<LetterReveal text="Ideas into" />);
    const container = screen.getByLabelText("Ideas into");
    expect(container).toBeInTheDocument();
    expect(container.querySelectorAll("span[aria-hidden='true']").length).toBe(
      "Ideas into".length,
    );
  });

  it("renders SplitTextReveal preserving multiline accessible text", () => {
    render(<SplitTextReveal text={"First line\nSecond line"} />);
    expect(screen.getByLabelText("First line Second line")).toBeInTheDocument();
  });

  it("renders Reveal and HeroMotion children", () => {
    render(
      <>
        <Reveal>
          <p>Revealed content</p>
        </Reveal>
        <HeroMotion>
          <p>Hero content</p>
        </HeroMotion>
      </>,
    );
    expect(screen.getByText("Revealed content")).toBeInTheDocument();
    expect(screen.getByText("Hero content")).toBeInTheDocument();
  });

  it("renders ScrollProgressBar", () => {
    const { container } = render(<ScrollProgressBar />);
    expect(container.firstChild).toBeTruthy();
  });
});
