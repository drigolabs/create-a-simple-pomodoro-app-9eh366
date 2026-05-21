import { createRoutesStub } from "react-router";
import { render, screen } from "@testing-library/react";

import Home from "./home";

describe("routes/home", () => {
  it("renders the Welcome heading", async () => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: Home,
      },
    ]);

    render(<Stub initialEntries={["/"]} />);

    const heading = await screen.findByRole("heading", {
      level: 1,
      name: /welcome/i,
    });
    expect(heading).toHaveTextContent("Welcome");
  });
});
