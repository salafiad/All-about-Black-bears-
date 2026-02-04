export const parseMoney = (value) => {
  const amount = Number.parseFloat(value);
  return Number.isNaN(amount) ? 0 : amount;
};

export const formatMoney = (value, formatter) => formatter.format(Math.round(value));

export const sumValues = (values) => values.reduce((total, value) => total + value, 0);

export const calculateSelfEmployed = ({ year1, year2, mode }) => {
  if (mode === "recent") {
    return year2 || year1;
  }
  const years = [year1, year2].filter((value) => value !== 0);
  if (years.length === 0) {
    return 0;
  }
  return sumValues(years) / years.length;
};

export const calculateK1 = ({ year1, year2, mode }) => {
  if (mode === "recent") {
    return year2 || year1;
  }
  const years = [year1, year2].filter((value) => value !== 0);
  if (years.length === 0) {
    return 0;
  }
  return sumValues(years) / years.length;
};

export const calculateTotals = ({
  w2Total,
  retirementTotal,
  otherTotal,
  selfEmployedTotal,
  k1Total,
}) => {
  const annualTotal = sumValues([w2Total, retirementTotal, otherTotal, selfEmployedTotal, k1Total]);
  return {
    annualTotal,
    monthlyTotal: annualTotal / 12,
  };
};
