// Ger oss extra matchers som toBeInTheDocument() och toHaveTextContent()
import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// Städa bort renderade komponenter efter varje test, annars staplas de på varandra.
afterEach(() => {
  cleanup();
});
