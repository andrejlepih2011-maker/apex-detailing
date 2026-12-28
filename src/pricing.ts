export type Selection = {
  car: string
  services: string[]
  extras: string[]
}

export const cars = [
  { id: 'compact', title: 'Компактный', factor: 1 },
  { id: 'sedan', title: 'Седан', factor: 1.1 },
  { id: 'crossover', title: 'Кроссовер', factor: 1.2 },
  { id: 'suv', title: 'Внедорожник', factor: 1.3 },
]

export const services = [
  { id: 'polish', title: 'Полировка кузова', price: 12000 },
  { id: 'ceramic', title: 'Керамическое покрытие', price: 25000 },
  { id: 'interior', title: 'Химчистка салона', price: 9000 },
  { id: 'film', title: 'Защита антигравийной плёнкой', price: 15000 },
  { id: 'care', title: 'Комплексный уход', price: 5000 },
]

export const extras = [
  { id: 'glass', title: 'Антидождь для стёкол', price: 2000 },
  { id: 'leather', title: 'Защитная обработка кожи', price: 3000 },
  { id: 'rims', title: 'Керамика для дисков', price: 3500 },
]

export const initialSelection: Selection = {
  car: 'compact',
  services: ['polish'],
  extras: [],
}

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export function rub(amount: number) {
  return currency.format(amount)
}

function sumPrices(items: { price: number }[]) {
  return items.reduce((sum, item) => sum + item.price, 0)
}

export function breakdown(selection: Selection) {
  const car = cars.find(item => item.id === selection.car) ?? cars[0]
  const chosenServices = services.filter(item => selection.services.includes(item.id))
  const chosenExtras = extras.filter(item => selection.extras.includes(item.id))
  const basePrice = sumPrices(chosenServices)
  const extraPrice = sumPrices(chosenExtras)
  return {
    car, chosenServices, chosenExtras, basePrice, extraPrice,
    amount: Math.round(basePrice * car.factor) + extraPrice,
  }
}

export function total(selection: Selection) {
  return breakdown(selection).amount
}
