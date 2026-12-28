
export default  function formatNumber(value, decimals = 3) {
  const rounded = Number(value.toFixed(decimals));
  return rounded === 0 ? "0" : rounded.toFixed(decimals);
}