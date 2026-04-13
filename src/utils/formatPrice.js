// src/utils/formatPrice.js
export const formatPrice = (price) => {
  if (price === undefined || price === null) return '';
  const num = Number(price);
  return `${num.toLocaleString('tm-TM', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} m.`;
};
