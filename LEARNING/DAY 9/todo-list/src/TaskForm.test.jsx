import { render, screen, fireEvent } from "@testing-library/react";
import { expect, vi } from "vitest";      //used to creat a mock function
import TaskForm from "./TaskForm";

describe("TaskForm", () => {
  it("check the button", () => {
    render(<TaskForm onAddTask = {() => {}} />);
    expect(screen.getByPlaceholderText("Enter A task")).toBeInTheDocument();
    expect(screen.getByText("Add Task")).toBeInTheDocument();
    expect(screen.getByText("Reset")).toBeInTheDocument();
  })
  it("calls onAddTask with the typed text when submitted", () => {
    const onAddTask = vi.fn();
    render(<TaskForm onAddTask={onAddTask} />);
    fireEvent.change(screen.getByPlaceholderText("Enter A Task"), {
      target: { value: "Do two code daily" },});
    fireEvent.click(screen.getByText("ADD TASK"));
    expect(onAddTask).toHaveBeenCalledWith("Do two code daily");
  });
  it("clears the input after a successful submit", () => {
    const onAddTask = vi.fn();
    render(<TaskForm onAddTask={onAddTask} />);
    const input = screen.getByPlaceholderText("Enter A Task");
    fireEvent.change(input, { target: { value: "Walk the dog" } });
    fireEvent.click(screen.getByText("ADD TASK"));
    expect(input.value).toBe("");
  });
});
    