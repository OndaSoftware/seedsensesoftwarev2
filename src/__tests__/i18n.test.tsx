import vm from "node:vm";
import { render, screen } from "@testing-library/react";
import {
  detectScript,
  localizeHref,
  pickLocale,
  stripLocale,
  switchLocalePath,
} from "@/i18n/config";
import { I18nProvider, useT } from "@/i18n/client";
import { getMessages } from "@/i18n/messages";
import { createT } from "@/i18n/translate";

/** Runs the inline <head> script against a fake browser and returns the redirect (if any). */
function runDetect(opts: {
  languages?: string[];
  language?: string;
  stored?: string | null;
  path?: string;
  search?: string;
  hash?: string;
}) {
  let redirected: string | null = null;
  const sandbox = {
    navigator: { languages: opts.languages, language: opts.language },
    localStorage: { getItem: () => opts.stored ?? null },
    location: {
      pathname: opts.path ?? "/",
      search: opts.search ?? "",
      hash: opts.hash ?? "",
      replace: (url: string) => {
        redirected = url;
      },
    },
  };
  vm.runInNewContext(detectScript, sandbox);
  return redirected;
}

describe("locale detection", () => {
  it.each([
    [["es-MX"], "es"], // Mexico
    [["es-419"], "es"],
    [["es-ES", "es"], "es"],
    [["pt-BR"], "pt"], // Brazil
    [["pt-PT"], "pt"],
    [["en-US"], "en"],
    [["fr-FR"], "en"], // unsupported → English
    [["de", "ja"], "en"],
    [[], "en"],
    [["fr-FR", "es-AR"], "es"], // first *supported* language wins
    [["en-GB", "es-MX"], "en"], // English preferred first
  ])("pickLocale(%j) → %s", (langs, expected) => {
    expect(pickLocale(langs)).toBe(expected);
  });

  it("redirects a Mexican browser to the Spanish page, keeping path/query/hash", () => {
    expect(runDetect({ languages: ["es-MX", "en"], path: "/about/", search: "?a=1", hash: "#x" })).toBe(
      "/es/about/?a=1#x",
    );
    expect(runDetect({ languages: ["es-MX"], path: "/" })).toBe("/es/");
  });

  it("redirects a Brazilian browser to Portuguese", () => {
    expect(runDetect({ languages: ["pt-BR"], path: "/benefits/" })).toBe("/pt/benefits/");
  });

  it("falls back to navigator.language when navigator.languages is missing", () => {
    expect(runDetect({ language: "es-MX", path: "/" })).toBe("/es/");
  });

  it("leaves English and unsupported languages alone", () => {
    expect(runDetect({ languages: ["en-US"] })).toBeNull();
    expect(runDetect({ languages: ["fr-FR"] })).toBeNull();
    expect(runDetect({ languages: ["ja-JP"] })).toBeNull();
  });

  it("an explicit stored choice beats the browser language", () => {
    expect(runDetect({ languages: ["es-MX"], stored: "en" })).toBeNull();
    expect(runDetect({ languages: ["en-US"], stored: "pt", path: "/about/" })).toBe("/pt/about/");
  });

  it("ignores garbage in storage", () => {
    expect(runDetect({ languages: ["es-MX"], stored: "xx", path: "/" })).toBe("/es/");
  });
});

describe("locale paths", () => {
  it("prefixes only internal absolute paths", () => {
    expect(localizeHref("es", "/about/")).toBe("/es/about/");
    expect(localizeHref("pt", "/")).toBe("/pt/");
    expect(localizeHref("es", "/es/about/")).toBe("/es/about/");
    expect(localizeHref("en", "/about/")).toBe("/about/");
    expect(localizeHref("es", "https://x.com/a")).toBe("https://x.com/a");
    expect(localizeHref("es", "#contact")).toBe("#contact");
    expect(localizeHref("es", "mailto:a@b.c")).toBe("mailto:a@b.c");
  });

  it("strips and switches locale prefixes", () => {
    expect(stripLocale("/es/about/")).toEqual({ locale: "es", path: "/about/" });
    expect(stripLocale("/es")).toEqual({ locale: "es", path: "/" });
    expect(stripLocale("/espresso/")).toEqual({ locale: "en", path: "/espresso/" });
    expect(switchLocalePath("/es/resources/trials/", "pt")).toBe("/pt/resources/trials/");
    expect(switchLocalePath("/pt/about/", "en")).toBe("/about/");
    expect(switchLocalePath("/about/", "es")).toBe("/es/about/");
  });
});

describe("t()", () => {
  const t = createT("es", { Hello: "Hola", "Hi {name}": "Hola {name}", "A <b>bold</b> move": "Un movimiento <b>audaz</b>" });

  it("translates, interpolates and falls back to the English msgid", () => {
    expect(t("Hello")).toBe("Hola");
    expect(t("Hi {name}", { name: "Ana" })).toBe("Hola Ana");
    expect(t("Missing string")).toBe("Missing string");
    expect(createT("en", { Hello: "Hola" })("Hello")).toBe("Hello");
  });

  it("renders rich text", () => {
    render(<p data-testid="p">{t.rich("A <b>bold</b> move", { b: (c) => <strong>{c}</strong> })}</p>);
    expect(screen.getByText("audaz").tagName).toBe("STRONG");
  });
});

describe("catalogs", () => {
  it("are non-empty for es and pt and actually differ from English", () => {
    for (const l of ["es", "pt"] as const) {
      const m = getMessages(l);
      expect(Object.keys(m).length).toBeGreaterThan(500);
      expect(m["Request a Demo"]).toBeTruthy();
      expect(m["Request a Demo"]).not.toBe("Request a Demo");
    }
  });

  it("I18nProvider supplies translations to useT()", () => {
    function Probe() {
      return <span>{useT()("Request a Demo")}</span>;
    }
    render(
      <I18nProvider locale="pt" messages={getMessages("pt")}>
        <Probe />
      </I18nProvider>,
    );
    expect(screen.getByText(getMessages("pt")["Request a Demo"])).toBeInTheDocument();
  });
});
