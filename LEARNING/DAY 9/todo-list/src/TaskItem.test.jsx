import { render, screen } from "@testing-library/react";
import TaskItem from "./TaskItem";

describe("TaskItem", () => {
  it("shows the task text", () => {
    render(<TaskItem task="Do Two Code Daily" />);
    expect(screen.getByText("Do Two Code Daily")).toBeInTheDocument();
  });
});

// function
// api
// protected api
// react compounted 