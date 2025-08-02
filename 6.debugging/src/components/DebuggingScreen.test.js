import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import DebuggingScreen from "../screens/DebuggingScreen";

describe("DebuggingScreen", () => {
  it("incrementa el contador cuando se presiona el botón", async () => {
    const { getByText } = render(<DebuggingScreen />);
    fireEvent.press(getByText("Increment"));

    await waitFor(() => {
      expect(getByText("Counter: 1")).toBeTruthy();
    });
  });
});
