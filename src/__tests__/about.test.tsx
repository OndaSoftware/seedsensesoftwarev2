import { render, screen } from "@testing-library/react";
import AboutPage from "@/app/(site)/about/page";
import { site } from "@/lib/site";

describe("AboutPage", () => {
  it("renders the hero headline", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Who We Are" }),
    ).toBeInTheDocument();
  });

  it("renders the mission statement", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("heading", {
        name: /simplifying seed trialing for smarter business decisions/i,
      }),
    ).toBeInTheDocument();
  });

  it("renders the founders story with both backgrounds", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("heading", {
        name: /seed industry know-how\. software craft/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/are Cal Poly graduates/i)).toBeInTheDocument();
  });

  it("introduces the team, with a photo of each person", () => {
    render(<AboutPage />);
    ["Joao Cavalcanti", "Hunter Singh", "Faseeh Hyder"].forEach((name) => {
      expect(screen.getByRole("heading", { level: 3, name })).toBeInTheDocument();
    });
    expect(screen.getByRole("img", { name: "Joao Cavalcanti" })).toHaveAttribute(
      "src",
      expect.stringContaining("landing_website/joao.png"),
    );
    expect(screen.getByRole("img", { name: "Hunter Singh" })).toHaveAttribute(
      "src",
      expect.stringContaining("landing_website/hunter.png"),
    );
    expect(screen.getByRole("img", { name: "Faseeh Hyder" })).toHaveAttribute(
      "src",
      expect.stringContaining("landing_website/faseeh.png"),
    );
  });

  it("shows the field and ASTA photos in a carousel", () => {
    render(<AboutPage />);
    [
      ["Joao and Hunter at ASTA 2025", "asta_2025_web.jpg"],
      ["Our booth at ASTA 2026", "asta_2026_web.jpg"],
      ["Hunter in the pepper field", "hunter_in_the_field_web.jpg"],
      ["Joao in the pepper field", "joao_in_the_field.jpeg"],
    ].forEach(([name, file]) => {
      expect(screen.getByRole("img", { name })).toHaveAttribute(
        "src",
        expect.stringContaining(`landing_website/${file}`),
      );
    });
    expect(screen.getByRole("button", { name: "Previous photo" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next photo" })).toBeEnabled();
  });

  it("links to the Onda Software website", () => {
    render(<AboutPage />);
    const ondaLinks = screen.getAllByRole("link", { name: "Onda Software" });
    expect(ondaLinks.length).toBeGreaterThan(0);
    ondaLinks.forEach((link) => {
      expect(link).toHaveAttribute("href", site.ondaUrl);
    });
  });

  it("renders the contact section", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("heading", { name: /your next variety could already be in your trials/i }),
    ).toBeInTheDocument();
  });
});
