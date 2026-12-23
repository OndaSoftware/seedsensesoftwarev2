import { render, screen } from "@testing-library/react";
import HomePage from "@/app/(site)/page";
import { site } from "@/lib/site";

describe("HomePage", () => {
  it("renders the new blog announcement banner", () => {
    render(<HomePage />);
    const bannerLink = screen.getByRole("link", {
      name: /batch evaluate: faster field evaluations/i,
    });
    expect(bannerLink).toHaveAttribute("href", "/evaluate-multiple");
  });

  it("renders the hero headline and demo CTA", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /find the next variety\s*worth selling/i }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: "Request a Demo" }).length,
    ).toBeGreaterThan(0);
  });

  it("renders the Seedway trusted-by section", () => {
    render(<HomePage />);
    const seedwayLink = screen.getByRole("link", { name: /seedway/i });
    expect(seedwayLink).toHaveAttribute("href", site.seedwayUrl);
    expect(
      screen.getByText(/one of the US's leading full-line seed companies/i),
    ).toBeInTheDocument();
  });

  it("renders all five feature sections", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { name: /record every result,.*even without signal/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /know where each.*variety was tested/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /score the traits that.*decide what you sell/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /show everyone.*why you chose it/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /find the next best variety/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/comparing two varieties side by side/i),
    ).toBeInTheDocument();
  });

  it("renders the four How It Works steps", () => {
    render(<HomePage />);
    ["Plant Your Trial", "Manage Tasks", "Evaluate Your Trial", "Compare & Decide"].forEach(
      (step) => {
        expect(screen.getByRole("heading", { name: step })).toBeInTheDocument();
      },
    );
  });

  it("renders the contact section", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { name: /your next variety could already be in your trials/i }),
    ).toBeInTheDocument();
  });
});
