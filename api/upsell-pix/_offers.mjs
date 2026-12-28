const prices = new Map([
  ['up2', 2631],
  ['up3', 2435],
  ['up4', 2142],
  ['up8', 1946],
  ['up9', 1473],
]);

export function getOffer(source) {
  const amount = prices.get(source);
  return amount === undefined ? null : { source, amount };
}
