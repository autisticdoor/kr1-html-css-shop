import { PRODUCTS, getNextRarity, getWearMeta, getWearOption } from '../data/products'

export const TRADE_UP_RARITIES = ['restricted', 'classified', 'covert']

export const getWearMidFloat = (option) => (option.floatMin + option.floatMax) / 2

export const buildTradeUp = (entries) => {
  const items = entries
    .map(({ productId, wearId, count }) => {
      const product = PRODUCTS.find((item) => item.id === productId)
      const wear = getWearOption(product, wearId)
      if (!product || !wear) return null
      return { product, wear, count }
    })
    .filter(Boolean)

  const totalCount = items.reduce((sum, item) => sum + item.count, 0)
  if (totalCount !== 10 || items.length === 0) return null

  const rarityId = items[0].product.rarity
  if (items.some((item) => item.product.rarity !== rarityId)) return null

  const nextRarity = getNextRarity(rarityId)
  if (!nextRarity) return null

  const averageFloat =
    items.reduce((sum, item) => sum + getWearMidFloat(item.wear) * item.count, 0) / totalCount
  const totalCost = items.reduce((sum, item) => sum + item.wear.price * item.count, 0)
  const nextProducts = PRODUCTS.filter((product) => product.rarity === nextRarity.id)
  const chance = nextProducts.length > 0 ? 100 / nextProducts.length : 0

  const outcomes = nextProducts.map((product) => {
    const float = Math.min(
      product.floatMax,
      Math.max(product.floatMin, averageFloat * (product.floatMax - product.floatMin) + product.floatMin),
    )
    const matchingWear =
      product.wears.find((option) => float >= option.floatMin && float <= option.floatMax) ??
      product.wears.reduce((min, option) => (option.price < min.price ? option : min), product.wears[0])

    return {
      product,
      chance,
      float,
      outcomeWear: matchingWear,
      potentialProfit: matchingWear.price - totalCost,
    }
  })

  return {
    rarityId,
    nextRarity,
    totalCount,
    averageFloat,
    totalCost,
    outcomes,
    wearLabels: items.map((item) => ({
      productId: item.product.id,
      wearId: item.wear.wear,
      count: item.count,
      label: getWearMeta(item.wear.wear)?.short,
    })),
  }
}
