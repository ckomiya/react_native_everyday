import React from "react";
import { render } from "@testing-library/react-native";
import Greeting from "./Greeting";

describe("Greeting Component", () => {
  it("se renderiza con el nombre correcto", () => {
    const { getByText } = render(<Greeting name="John" />);
    expect(getByText("Hello, John!")).toBeTruthy();
  });

  it("no renderiza un saludo incorrecto", () => {
    const { queryByText } = render(<Greeting name="John" />);
    expect(queryByText("Hello, Jane!")).toBeNull();
  });
});
