# API — приложение «Место» (бронирование отелей)

Спецификация запросов и моделей данных для бэкенда. Фронтенд — Expo / React Native (Expo Router).

---

## 1. Сущности (модели данных)

### User — пользователь
| Поле | Тип | Где используется в приложении |
|------|-----|-------------------------------|
| id | number \| string | — |
| login | string | Регистрация, вход |
| email | string | Профиль, оформление брони |
| phone | string | Оформление брони |
| password | string (только при отправке) | Регистрация, вход |
| fio / fullName | string | Регистрация, профиль («Анна Смирнова») |
| avatarUrl | string \| null | Аватар в профиле (сейчас заглушка — логотип приложения) |
| preferences.housingType | 'hotel' \| 'apartments' | Форма регистрации |
| preferences.wifi | boolean | Форма регистрации |
| preferences.parking | boolean | Форма регистрации |

**Важно уточнить:** в форме регистрации одно поле «Email/Телефон». Нужно решить:
- либо API принимает одно поле `contact` и само определяет тип;
- либо фронтенд определяет тип по наличию `@` и шлёт отдельно `email` или `phone`.

### Hotel — отель
| Поле | Тип | Где используется |
|------|-----|------------------|
| id | number | Список, детали |
| name | string | «Отель «Тихая Нева»» |
| rating | number (float) | 9.2 — бейдж рейтинга |
| stars | number 3/4/5 | «★★★★» |
| district | string | «Центр», «Литейный округ» |
| distance | string | «0,8 км до Невского» |
| priceFrom | number | Цена в карточке results |
| address | string | Экран отеля |
| description | string | Экран отеля |
| photos | string[] | Карусель фото |
| amenities | string[] | Wi-Fi, Парковка, Завтрак |

### Room — номер
| Поле | Тип | Где используется |
|------|-----|------------------|
| id | number | — |
| hotelId | number | Связь с отелем |
| title | string | «Стандарт», «Делюкс с видом» |
| description | string | «2 гостя · 20 м² · двуспальная кровать» |
| pricePerNight | number | 6400 |
| imageUrl | string | Фото номера |
| capacity | number | кол-во гостей |
| area | number | площадь, м² |

### Booking — бронирование
| Поле | Тип | Где используется |
|------|-----|------------------|
| id | number | — |
| userId | number | — |
| hotelId / roomId | number | — |
| hotelName | string | «Мои бронирования» |
| roomType | string | «Стандарт» |
| guests | number | 2 |
| checkIn / checkOut | string (ISO) | Даты |
| nights | number | 3 ночи |
| totalPrice | number | 21600 |
| status | 'confirmed' \| 'pending' \| 'cancelled' | Бейдж статуса |
| imageUrl | string | Фото в карточке |
| createdAt | string (ISO) | — |

### Review — отзыв
| Поле | Тип | Где используется |
|------|-----|------------------|
| id | number | — |
| userId / hotelId | number | — |
| hotelName | string | «Мои отзывы» |
| rating | number 1–5 | Звёзды |
| comment / text | string | Текст отзыва |
| photos | string[] | До 5 фото |
| createdAt / date | string | «май 2026» |

### City — город
`id`, `name` — справочник для экрана поиска (сейчас 4 города захардкожены: Санкт-Петербург, Москва, Казань, Сочи).

### ExtraService — доп. услуга
`key` (`breakfast`, `transfer`), `label`, `price` (2400, 1500).

---

## 2. Эндпоинты

### Авторизация
| Метод | Путь | Body | Ответ |
|-------|------|------|-------|
| POST | `/auth/register` | `login`, `email`/`phone`, `password`, `fio`, `preferences` | `token`, `user` |
| POST | `/auth/login` | `login`, `password` | `token`, `user` |
| POST | `/auth/logout` | — | ok |
| GET | `/me` | — | `User` (для профиля) |
| PATCH | `/me` | `fio`, `email`, `phone`, `avatarUrl`, `preferences` | `User` |

### Справочники
| Метод | Путь | Ответ |
|-------|------|-------|
| GET | `/cities` | `[{ id, name }]` |

### Поиск отелей (экран «Поиск»)
| Метод | Путь | Параметры |
|-------|------|-----------|
| GET | `/hotels/search` | `city`, `checkIn`, `checkOut`, `guests`, `page`, `limit` |

### Результаты поиска (фильтры)
```
GET /hotels/search
  ?city=Санкт-Петербург
  &checkIn=2026-06-12
  &checkOut=2026-06-15
  &guests=2
  &minPrice=3000
  &maxPrice=12000
  &stars=3,4,5
  &sort=popular
  &page=1
  &limit=10
```
Ответ:
```json
{
  "items": [Hotel],
  "total": 24,
  "hasMore": true
}
```
- `total` → строка «Найдено 24 отеля»
- `hasMore` → кнопка «Загрузить ещё»

### Отель
| Метод | Путь | Ответ |
|-------|------|-------|
| GET | `/hotels/:id` | `Hotel` + `description`, `address`, `rating`, `photos` |
| GET | `/hotels/:id/rooms` | `[Room]` |
| GET | `/hotels/:id/reviews` | `[Review]` |

### Бронирование
| Метод | Путь | Body |
|-------|------|------|
| POST | `/bookings` | `hotelId`, `roomId`, `checkIn`, `checkOut`, `guests`, `name`, `phone`, `email`, `extras: [{ key, selected }]`, `paymentMethod: 'card' \| 'sbp'`, `totalPrice` |

Ответ: созданный `Booking`.

| Метод | Путь | Параметры |
|-------|------|-----------|
| GET | `/bookings` | `status=upcoming\|past`, `page`, `limit` |
| POST | `/bookings/:id/cancel` | — |

### Отзывы
| Метод | Путь | Body / параметры |
|-------|------|------------------|
| GET | `/me/reviews` | — |
| POST | `/reviews` | `hotelId`, `rating`, `comment`, `photos: []` |
| DELETE | `/reviews/:id` | — |

### Загрузка изображений (аватарки и фото)
| Метод | Путь | Что загружаем |
|-------|------|---------------|
| POST | `/uploads/image` (multipart/form-data) | Аватар профиля, фото отзывов (до 5), фото отелей |

Ответ:
```json
{ "url": "https://cdn.example.com/images/abc.jpg" }
```
URL затем сохраняется в `avatarUrl` / `photos[]` / `imageUrl`.

### Уведомления
| Метод | Путь | Body |
|-------|------|-----|
| POST | `/me/push-token` | `token` |
| POST | `/bookings/:id/notify` | — |

---

## 3. Форматы полей (зафиксировать сразу)

| Поле | Формат |
|------|--------|
| Даты | ISO `YYYY-MM-DD` (не «12 июн — 15 июн» — это только отображение) |
| Цена | number, рубли (форматирование «1 234 ₽» делает фронт) |
| Рейтинг | number с плавающей точкой (9.2) |
| Звёзды | number 3 / 4 / 5 |
| Статус брони | enum `confirmed` / `pending` / `cancelled` |
| Изображения | URL-строки, не base64 |
| Способ оплаты | enum `card` / `sbp` |

---

## 4. Приоритет реализации (MVP)

1. `POST /auth/register`, `POST /auth/login`, `GET /me`
2. `GET /cities`
3. `GET /hotels/search` (с фильтрами и пагинацией)
4. `GET /hotels/:id`, `GET /hotels/:id/rooms`
5. `POST /bookings`, `GET /bookings`
6. `POST /uploads/image` (аватар + фото отзывов)

Вторым этапом: отзывы (`/me/reviews`, `POST /reviews`) и уведомления. Экраны для них уже готовы.
