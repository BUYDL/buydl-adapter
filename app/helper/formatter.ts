export const formatter = {
  currency: (amount: number, currency: string, locale: string) => {
    let formatted = `${amount} ${currency}`;

    try {
      formatted = new Intl.NumberFormat(locale, {
        style: "currency",
        currency: currency,
        minimumFractionDigits: 2,
      }).format(amount);
    } catch (err) {
      console.log(err);
    }

    return formatted.replace("€", "€\u00A0");
  },
};

export default formatter;
