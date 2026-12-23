export const categories = [
  { id: 'veg', name: 'Овощи и\u00a0зелень' },
  { id: 'fruit', name: 'Фрукты и\u00a0ягоды' },
  { id: 'dairy', name: 'Молочное и\u00a0яйца' },
  { id: 'pantry', name: 'Бакалея' },
] as const

export type CategoryId = (typeof categories)[number]['id']

type Good = { id: string; name: string; category: CategoryId; price: number; unit: string; from: string }

export const goods: Good[] = [
  { id: 'tomato', name: 'Помидоры на\u00a0ветке', category: 'veg', price: 240, unit: 'кг', from: 'теплица в\u00a0Луговом, 18\u00a0км' },
  { id: 'milk', name: 'Молоко 3,8%', category: 'dairy', price: 110, unit: 'литр', from: 'ферма «Рассвет», 32\u00a0км' },
  { id: 'apple', name: 'Яблоки', category: 'fruit', price: 130, unit: 'кг', from: 'сад в\u00a0Заречье, 54\u00a0км' },
  { id: 'carrot', name: 'Морковь', category: 'veg', price: 70, unit: 'кг', from: 'поле в\u00a0Луговом, 18\u00a0км' },
  { id: 'honey', name: 'Мёд цветочный', category: 'pantry', price: 480, unit: 'банка', from: 'пасека в\u00a0Заречье, 54\u00a0км' },
  { id: 'cucumber', name: 'Огурцы', category: 'veg', price: 190, unit: 'кг', from: 'теплица в\u00a0Луговом, 18\u00a0км' },
  { id: 'eggs', name: 'Яйца', category: 'dairy', price: 140, unit: '10 штук', from: 'ферма «Рассвет», 32\u00a0км' },
  { id: 'orange', name: 'Апельсины', category: 'fruit', price: 180, unit: 'кг', from: 'Турция, ближе не\u00a0растут' },
  { id: 'potato', name: 'Картофель', category: 'veg', price: 55, unit: 'кг', from: 'поле в\u00a0Луговом, 18\u00a0км' },
  { id: 'cheese', name: 'Сыр выдержанный', category: 'dairy', price: 950, unit: 'кг', from: 'сыроварня в\u00a0Дубках, 41\u00a0км' },
  { id: 'cabbage', name: 'Капуста', category: 'veg', price: 45, unit: 'кг', from: 'поле в\u00a0Луговом, 18\u00a0км' },
  { id: 'rice', name: 'Рис длинный', category: 'pantry', price: 120, unit: 'кг', from: 'Краснодарский край' },
  { id: 'banana', name: 'Бананы', category: 'fruit', price: 150, unit: 'кг', from: 'Эквадор, тут без чудес' },
  { id: 'spinach', name: 'Шпинат', category: 'veg', price: 90, unit: 'пучок', from: 'теплица в\u00a0Луговом, 18\u00a0км' },
  { id: 'oil', name: 'Масло оливковое', category: 'pantry', price: 890, unit: '0,5\u00a0л', from: 'Греция' },
  { id: 'strawberry', name: 'Клубника', category: 'fruit', price: 420, unit: '250\u00a0г', from: 'теплица в\u00a0Луговом, 18\u00a0км' },
]
