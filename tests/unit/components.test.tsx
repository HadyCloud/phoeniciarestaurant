import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HoursTable } from "@/components/layout/HoursTable";
import { ServiceStatus } from "@/components/layout/ServiceStatus";
import { pickFile } from "@/components/motion/FilmLoop";
import { MenuViewer, PhotoButton, type Slide } from "@/components/sections/carte/MenuViewer";
import { Emphasis } from "@/components/ui/Emphasis";
import { getDictionary } from "@/i18n";

vi.mock(import("@/config/site"), async (original) => {
  const real = await original();
  const { HOURS } = await import("./hours-fixture");
  return { ...real, site: { ...real.site, hours: { ...real.site.hours, ...HOURS } } as typeof real.site };
});

const fr = getDictionary("fr");

describe("status pill", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("follows the clock without a reload", () => {
    vi.setSystemTime(new Date("2026-12-16T14:59:50+01:00"));
    render(<ServiceStatus dict={fr} />);
    const pill = screen.getByTestId("status-pill");
    expect(pill).toHaveAttribute("data-status", "open");
    act(() => vi.advanceTimersByTime(30_000));
    expect(pill).toHaveAttribute("data-status", "closed");
    expect(pill).toHaveTextContent("Fermé · ouvre à 18h");
  });
});

describe("hours table", () => {
  it("marks today, and tells the truth on a special day", () => {
    vi.useFakeTimers({ now: new Date("2026-12-24T10:00:00+01:00") });
    render(<HoursTable dict={fr} />);
    vi.useRealTimers();
    const today = document.querySelectorAll("[data-today]");
    expect(today).toHaveLength(2); // the day in the week table; on phones the special day, not "Jeu–Dim"
    expect(today[0]).toHaveTextContent("Jeudi");
    expect(today[0]).toHaveTextContent("Aujourd'hui");
    expect(today[0]).toHaveTextContent("11h30–17h");
    expect(today[1]).toHaveTextContent(/Jeudi 24 décembre.*Aujourd'hui.*11h30–17h/);
    expect(screen.getByTestId("special-hours")).toHaveTextContent("Vendredi 25 décembre");
  });
});

describe("photo viewer", () => {
  const slide = (id: string, name: string): Slide => ({
    id,
    name,
    price: "5,50 €",
    alt: `Bol de ${name}`,
    avif: "",
    webp: "",
    src: `/images/${id}.webp`,
    lqip: "",
    w: 5,
    h: 4,
  });
  const slides = [slide("a", "Houmous"), slide("b", "Taboulé"), slide("c", "Fattouche")];
  const labels = { viewer: "Photos", close: "Fermer", previous: "Précédent", next: "Suivant" };
  const open = async () => {
    render(
      <MenuViewer slides={slides} labels={labels}>
        <PhotoButton id="b" label="Agrandir" className="">
          photo
        </PhotoButton>
      </MenuViewer>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Agrandir" }));
    return screen.getByTestId("viewer");
  };

  it("opens on the dish, goes round with the arrows and closes", async () => {
    const viewer = await open();
    expect(viewer).toHaveTextContent("Taboulé");
    expect(viewer).toHaveTextContent("2/3");
    fireEvent.keyDown(viewer, { key: "ArrowRight" });
    expect(viewer).toHaveTextContent("Fattouche");
    fireEvent.keyDown(viewer, { key: "ArrowRight" });
    expect(viewer).toHaveTextContent("1/3");
    await userEvent.click(screen.getByRole("button", { name: "Précédent" }));
    expect(viewer).toHaveTextContent("3/3");
    await userEvent.click(screen.getByRole("button", { name: "Fermer" }));
    expect(screen.queryByTestId("viewer")).toBeNull();
  });

  it("follows a swipe, the other way round in Arabic", async () => {
    const viewer = await open();
    const picture = viewer.querySelector("picture") as Element;
    fireEvent.pointerDown(picture, { clientX: 200 });
    fireEvent.pointerUp(picture, { clientX: 90 });
    expect(viewer).toHaveTextContent("3/3");
    document.documentElement.dir = "rtl";
    fireEvent.keyDown(viewer, { key: "ArrowRight" });
    expect(viewer).toHaveTextContent("2/3");
    document.documentElement.dir = "";
  });
});

describe("films", () => {
  const cut = { src: "/video/hero", sizes: [720, 1080] };
  it("come in the size of the screen, and not at all on data saver", () => {
    expect(pickFile(cut, 1440, { effectiveType: "4g" })).toBe("/video/hero-1080");
    expect(pickFile(cut, 1440, { effectiveType: "3g" })).toBe("/video/hero-720");
    expect(pickFile(cut, 1024, undefined)).toBe("/video/hero-720");
    expect(pickFile(cut, 1440, { saveData: true })).toBeNull();
    expect(pickFile(cut, 390, { effectiveType: "slow-2g" })).toBeNull();
  });
});

describe("headlines", () => {
  it("put the *second beat* in italics", () => {
    render(<Emphasis text="Un coup de fil, *une table.*" />);
    expect(screen.getByText("une table.").tagName).toBe("EM");
  });
});
