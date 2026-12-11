const npDigits = "०१२३४५६७८९";

export function npr(amount: number) {
  if (amount === 0) return "Free";
  return "Rs " + amount.toLocaleString("en-IN");
}

export function toNpDigits(s: string | number) {
  return String(s).replace(/[0-9]/g, (d) => npDigits[+d]);
}

export function parseList<T = string>(json: string | null | undefined): T[] {
  try {
    const v = JSON.parse(json ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function discountPct(price: number, compare?: number | null) {
  if (!compare || compare <= price) return 0;
  return Math.round(((compare - price) / compare) * 100);
}

export function fmtDate(d: Date | string | null | undefined, withTime = false) {
  if (!d) return "";
  return new Date(d).toLocaleString("en-GB", {
    timeZone: "Asia/Kathmandu",
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  });
}

/** Next occurrence of a weekday (6 = Saturday) in Nepal time, at given hour. */
export function nextWeekday(day = 6, from = new Date()) {
  const d = new Date(from);
  const diff = (day - d.getDay() + 7) % 7 || 7;
  d.setDate(d.getDate() + diff);
  return d;
}
