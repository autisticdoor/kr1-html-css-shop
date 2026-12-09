const DAY = 24 * 60 * 60 * 1000

const hashString = (value) => {
  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

const createRandom = (seed) => {
  let state = seed
  return () => {
    state += 0x6d2b79f5
    let value = state
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

export const getPriceHistory = (productId, wearId, basePrice, days = 30) => {
  const random = createRandom(hashString(`${productId}:${wearId}`))
  const today = new Date()
  today.setHours(12, 0, 0, 0)
  const points = []

  for (let index = days - 1; index >= 0; index -= 1) {
    const step = days - 1 - index
    const progress = step / (days - 1)
    const date = new Date(today.getTime() - index * DAY)
    const trend = 1 + (progress - 0.5) * 0.06
    const wave = Math.sin(step / 3.7 + (hashString(productId) % 10)) * 0.02
    const noise = (random() - 0.5) * 0.028
    const price = index === 0 ? basePrice : Math.max(1, Math.round(basePrice * trend * (1 + wave + noise)))
    points.push({ date: date.toISOString(), price })
  }

  return points
}
