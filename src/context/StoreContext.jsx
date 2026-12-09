import { createContext, useCallback, useContext, useMemo } from 'react'
import { usePersistentState } from '../hooks/usePersistentState'
import { getProductById, getWearMeta, getWearOption } from '../data/products'
import { calculateDiscount, getPromo } from '../data/promoCodes'
import { useToast } from './ToastContext'

export const ORDER_STATUSES = {
  pending: {
    id: 'pending',
    label: 'Ожидает оплаты',
    description: 'Заказ создан и ждёт оплаты',
    action: 'Отметить оплаченным',
  },
  paid: {
    id: 'paid',
    label: 'Оплачен',
    description: 'Оплата получена, готовим передачу',
    action: 'Передать в Steam',
  },
  delivered: {
    id: 'delivered',
    label: 'Передан в Steam',
    description: 'Скин отправлен на указанную ссылку обмена',
    action: null,
  },
}

export const ORDER_STATUS_SEQUENCE = ['pending', 'paid', 'delivered']

const StoreContext = createContext(null)

const formatRub = (value) => new Intl.NumberFormat('ru-RU').format(value)

const makeCartKey = (productId, wearId) => `${productId}::${wearId}`

export function StoreProvider({ children }) {
  const { showToast } = useToast()
  const [cart, setCart] = usePersistentState('skinshop:cart', [])
  const [favorites, setFavorites] = usePersistentState('skinshop:favorites', [])
  const [compare, setCompare] = usePersistentState('skinshop:compare', [])
  const [orders, setOrders] = usePersistentState('skinshop:orders', [])
  const [promoCode, setPromoCode] = usePersistentState('skinshop:promo', null)

  const cartItems = useMemo(
    () =>
      cart
        .map((item) => {
          const product = getProductById(item.productId)
          const wear = getWearOption(product, item.wearId)
          if (!product || !wear) return null
          return {
            ...item,
            key: makeCartKey(item.productId, item.wearId),
            product,
            wear,
            wearMeta: getWearMeta(item.wearId),
            lineTotal: wear.price * item.qty,
          }
        })
        .filter(Boolean),
    [cart],
  )

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems],
  )

  const promoInfo = useMemo(() => getPromo(promoCode), [promoCode])
  const promoValid = Boolean(
    promoInfo && (!promoInfo.minSubtotal || subtotal >= promoInfo.minSubtotal),
  )
  const discount = useMemo(
    () => (promoValid ? calculateDiscount(subtotal, promoInfo) : 0),
    [promoValid, subtotal, promoInfo],
  )
  const total = Math.max(0, subtotal - discount)
  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems],
  )

  const addToCart = useCallback(
    (productId, wearId, qty = 1) => {
      const product = getProductById(productId)
      const wear = getWearOption(product, wearId)
      if (!product || !wear) {
        showToast('Не удалось добавить скин в корзину', 'error')
        return false
      }

      const key = makeCartKey(productId, wearId)
      setCart((current) => {
        const existing = current.find((item) => makeCartKey(item.productId, item.wearId) === key)
        if (existing) {
          return current.map((item) =>
            makeCartKey(item.productId, item.wearId) === key
              ? { ...item, qty: Math.min(99, item.qty + qty) }
              : item,
          )
        }
        return [...current, { productId, wearId, qty }]
      })
      showToast(`${product.name} · ${getWearMeta(wearId)?.short} добавлен в корзину`)
      return true
    },
    [setCart, showToast],
  )

  const removeFromCart = useCallback(
    (key) => {
      setCart((current) =>
        current.filter((item) => makeCartKey(item.productId, item.wearId) !== key),
      )
      showToast('Скин удалён из корзины')
    },
    [setCart, showToast],
  )

  const updateQty = useCallback(
    (key, qty) => {
      const nextQty = Math.max(0, Math.min(99, Number(qty) || 0))
      if (nextQty === 0) {
        setCart((current) =>
          current.filter((item) => makeCartKey(item.productId, item.wearId) !== key),
        )
        return
      }
      setCart((current) =>
        current.map((item) =>
          makeCartKey(item.productId, item.wearId) === key ? { ...item, qty: nextQty } : item,
        ),
      )
    },
    [setCart],
  )

  const clearCart = useCallback(() => {
    setCart([])
    setPromoCode(null)
  }, [setCart, setPromoCode])

  const toggleFavorite = useCallback(
    (productId) => {
      const product = getProductById(productId)
      const exists = favorites.includes(productId)
      setFavorites((current) =>
        exists ? current.filter((id) => id !== productId) : [...current, productId],
      )
      showToast(
        `${product?.name ?? 'Скин'} ${exists ? 'убран из избранного' : 'добавлен в избранное'}`,
      )
    },
    [favorites, setFavorites, showToast],
  )

  const toggleCompare = useCallback(
    (productId) => {
      const product = getProductById(productId)
      if (compare.includes(productId)) {
        setCompare((current) => current.filter((id) => id !== productId))
        showToast(`${product?.name ?? 'Скин'} убран из сравнения`)
        return false
      }
      if (compare.length >= 3) {
        showToast('В сравнении может быть не больше 3 скинов', 'error')
        return false
      }
      setCompare((current) => [...current, productId])
      showToast(`${product?.name ?? 'Скин'} добавлен к сравнению`)
      return true
    },
    [compare, setCompare, showToast],
  )

  const clearCompare = useCallback(() => {
    setCompare([])
    showToast('Сравнение очищено')
  }, [setCompare, showToast])

  const applyPromo = useCallback(
    (code) => {
      const normalized = String(code ?? '').trim().toUpperCase()
      const found = getPromo(normalized)
      if (!found) {
        showToast('Промокод не найден', 'error')
        return false
      }
      if (found.minSubtotal && subtotal < found.minSubtotal) {
        showToast(`Промокод действует от ${formatRub(found.minSubtotal)} ₽`, 'error')
        return false
      }
      setPromoCode(normalized)
      showToast(`Промокод ${normalized} применён`)
      return true
    },
    [setPromoCode, showToast, subtotal],
  )

  const removePromo = useCallback(() => {
    setPromoCode(null)
    showToast('Промокод убран')
  }, [setPromoCode, showToast])

  const addOrder = useCallback(
    ({ customer, promo }) => {
      const now = new Date()
      const order = {
        id: `order-${now.getTime()}`,
        number: `SS-${now.getFullYear()}-${String(orders.length + 1).padStart(4, '0')}`,
        createdAt: now.toISOString(),
        status: 'pending',
        statusUpdatedAt: now.toISOString(),
        customer,
        promo: promo ?? null,
        items: cartItems.map((item) => ({
          productId: item.productId,
          wearId: item.wearId,
          name: item.product.name,
          image: item.product.image,
          rarity: item.product.rarity,
          wearLabel: item.wearMeta?.label,
          floatMin: item.wear.floatMin,
          floatMax: item.wear.floatMax,
          qty: item.qty,
          price: item.wear.price,
        })),
        subtotal,
        discount,
        total,
      }
      setOrders((current) => [order, ...current])
      return order
    },
    [cartItems, discount, orders.length, setOrders, subtotal, total],
  )

  const advanceOrder = useCallback(
    (orderId) => {
      const order = orders.find((item) => item.id === orderId)
      if (!order) return
      const index = ORDER_STATUS_SEQUENCE.indexOf(order.status)
      const nextStatus = ORDER_STATUS_SEQUENCE[index + 1]
      if (!nextStatus) return
      setOrders((current) =>
        current.map((item) =>
          item.id === orderId
            ? { ...item, status: nextStatus, statusUpdatedAt: new Date().toISOString() }
            : item,
        ),
      )
      showToast(`Заказ ${order.number}: ${ORDER_STATUSES[nextStatus].label}`)
    },
    [orders, setOrders, showToast],
  )

  const repeatOrder = useCallback(
    (order) => {
      const available = order.items.filter((item) => {
        const product = getProductById(item.productId)
        return Boolean(product && getWearOption(product, item.wearId))
      })
      if (available.length === 0) {
        showToast('Товары из заказа больше недоступны', 'error')
        return
      }
      setCart((current) => {
        const next = [...current]
        available.forEach((item) => {
          const key = makeCartKey(item.productId, item.wearId)
          const index = next.findIndex(
            (cartItem) => makeCartKey(cartItem.productId, cartItem.wearId) === key,
          )
          if (index >= 0) {
            next[index] = { ...next[index], qty: Math.min(99, next[index].qty + item.qty) }
          } else {
            next.push({ productId: item.productId, wearId: item.wearId, qty: item.qty })
          }
        })
        return next
      })
      showToast('Товары из заказа добавлены в корзину')
    },
    [setCart, showToast],
  )

  const isFavorite = useCallback((productId) => favorites.includes(productId), [favorites])
  const isInCompare = useCallback((productId) => compare.includes(productId), [compare])

  const value = useMemo(
    () => ({
      cart,
      cartItems,
      cartCount,
      subtotal,
      discount,
      total,
      promoCode,
      promoInfo,
      promoValid,
      favorites,
      compare,
      orders,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleFavorite,
      isFavorite,
      toggleCompare,
      isInCompare,
      clearCompare,
      applyPromo,
      removePromo,
      addOrder,
      advanceOrder,
      repeatOrder,
    }),
    [
      cart,
      cartItems,
      cartCount,
      subtotal,
      discount,
      total,
      promoCode,
      promoInfo,
      promoValid,
      favorites,
      compare,
      orders,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleFavorite,
      isFavorite,
      toggleCompare,
      isInCompare,
      clearCompare,
      applyPromo,
      removePromo,
      addOrder,
      advanceOrder,
      repeatOrder,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore должен использоваться внутри StoreProvider')
  return context
}
