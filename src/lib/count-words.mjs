// A count in words, as the panels' prose writes it: in words below a hundred, in digits from there.
// Plain JavaScript, so the page and the browser checks (scripts/verify-views.mjs) share it.

const UNITS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

/** @param {number} n */
export function countWord(n) {
  if (!Number.isInteger(n) || n < 0 || n >= 100) return String(n);
  if (n < 20) return UNITS[n];
  return TENS[Math.floor(n / 10)] + (n % 10 ? `-${UNITS[n % 10]}` : "");
}
