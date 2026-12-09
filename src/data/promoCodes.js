export const PROMO_CODES = {
  SKIN10: {
    code: 'SKIN10',
    type: 'percent',
    value: 10,
    description: '−10% на весь заказ',
  },
  STEAM15: {
    code: 'STEAM15',
    type: 'percent',
    value: 15,
    minSubtotal: 5000,
    description: '−15% при заказе от 5 000 ₽',
  },
  FIRST500: {
    code: 'FIRST500',
    type: 'fixed',
    value: 500,
    minSubtotal: 3000,
    description: '−500 ₽ при заказе от 3 000 ₽',
  },
  FLOAT5: {
    code: 'FLOAT5',
    type: 'percent',
    value: 5,
    description: '−5% на весь заказ',
  },
}

export const getPromo = (code) => {
  if (!code) return null
  return PROMO_CODES[String(code).trim().toUpperCase()] ?? null
}

export const calculateDiscount = (subtotal, promo) => {
  if (!promo || subtotal <= 0) return 0
  if (promo.minSubtotal && subtotal < promo.minSubtotal) return 0
  if (promo.type === 'percent') return Math.round((subtotal * promo.value) / 100)
  return Math.min(promo.value, subtotal)
}
