const FormatCurrency = (monthlyPrice: number) => {
  const amount = monthlyPrice / 100;
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
};

export default FormatCurrency;
