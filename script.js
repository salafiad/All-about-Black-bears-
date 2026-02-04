import {
  calculateK1,
  calculateSelfEmployed,
  calculateTotals,
  formatMoney,
  parseMoney,
  sumValues,
} from "./calculations.js";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const moneyInputs = () => Array.from(document.querySelectorAll(".money"));

const sumCategory = (category) => {
  const values = moneyInputs()
    .filter((input) => input.dataset.category === category)
    .map((input) => parseMoney(input.value));
  return sumValues(values);
};

const sumSelfEmployed = () => {
  const getValue = (key) =>
    parseMoney(document.querySelector(`[data-self="${key}"]`)?.value ?? 0);

  const year1 = getValue("year1") + getValue("year1-add") - getValue("year1-sub");
  const year2 = getValue("year2") + getValue("year2-add") - getValue("year2-sub");
  const mode = document.querySelector("input[name='self-employed-mode']:checked")?.value;
  return calculateSelfEmployed({ year1, year2, mode });
};

const sumK1 = () => {
  const getValue = (key) =>
    parseMoney(document.querySelector(`[data-k1="${key}"]`)?.value ?? 0);

  const year1 = getValue("year1") + getValue("year1-gp") + getValue("year1-add");
  const year2 = getValue("year2") + getValue("year2-gp") + getValue("year2-add");
  const mode = document.querySelector("input[name='k1-mode']:checked")?.value;
  return calculateK1({ year1, year2, mode });
};

const updateTotals = () => {
  const w2Total = sumCategory("w2");
  const retirementTotal = sumCategory("retirement");
  const otherTotal = sumCategory("other");
  const selfEmployedTotal = sumSelfEmployed();
  const k1Total = sumK1();

  const { annualTotal, monthlyTotal } = calculateTotals({
    w2Total,
    retirementTotal,
    otherTotal,
    selfEmployedTotal,
    k1Total,
  });

  document.getElementById("annual-total").textContent = formatMoney(
    annualTotal,
    currencyFormatter
  );
  document.getElementById("monthly-total").textContent = formatMoney(
    monthlyTotal,
    currencyFormatter
  );

  document.getElementById("w2-total").textContent = formatMoney(w2Total, currencyFormatter);
  document.getElementById("retirement-total").textContent = formatMoney(
    retirementTotal,
    currencyFormatter
  );
  document.getElementById("other-total").textContent = formatMoney(otherTotal, currencyFormatter);

  document.getElementById("self-employed-total").textContent = formatMoney(
    selfEmployedTotal,
    currencyFormatter
  );
  document.getElementById("self-employed-total-summary").textContent =
    formatMoney(selfEmployedTotal, currencyFormatter);

  document.getElementById("k1-total").textContent = formatMoney(k1Total, currencyFormatter);
  document.getElementById("k1-total-summary").textContent = formatMoney(
    k1Total,
    currencyFormatter
  );
};

const addOtherIncomeRow = () => {
  const list = document.getElementById("other-income-list");
  const row = document.createElement("div");
  row.className = "other-row";
  row.innerHTML = `
    <input type="text" placeholder="Description" aria-label="Other income description" />
    <input
      type="number"
      inputmode="decimal"
      class="money"
      data-category="other"
      placeholder="Annual amount"
      aria-label="Other income amount"
    />
    <button type="button" class="ghost" aria-label="Remove income line">Remove</button>
  `;
  list.appendChild(row);

  row.querySelector("button")?.addEventListener("click", () => {
    row.remove();
    updateTotals();
  });

  row.querySelectorAll("input").forEach((input) =>
    input.addEventListener("input", updateTotals)
  );
};

const init = () => {
  moneyInputs().forEach((input) => input.addEventListener("input", updateTotals));
  document
    .querySelectorAll("input[name='self-employed-mode'], input[name='k1-mode']")
    .forEach((input) => input.addEventListener("change", updateTotals));

  document.getElementById("add-income").addEventListener("click", addOtherIncomeRow);

  updateTotals();
};

init();
