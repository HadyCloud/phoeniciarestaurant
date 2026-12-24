/**
 * Runs in the page. For each signature dish, the side of its name where the photo stands, once both are squares of
 * the same size, side by side; "moving" as long as they overlap.
 */
export function checkerboard(dishes: Element[]) {
  return dishes.map((dish) => {
    const [photo, name] = [...dish.querySelectorAll("a > span")].map((e) => e.getBoundingClientRect());
    if (!photo || !name) return "missing";
    const same = (a: number, b: number) => Math.abs(a - b) < 1;
    if (!same(photo.width, photo.height) || !same(photo.width, name.width) || !same(name.width, name.height))
      return "not square";
    if (same(photo.bottom, name.top)) return "above";
    if (same(photo.top, name.bottom)) return "below";
    if (same(photo.right, name.left)) return "left";
    return same(photo.left, name.right) ? "right" : "moving";
  });
}
