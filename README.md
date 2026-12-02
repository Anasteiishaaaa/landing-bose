# Bose – адаптивний лендінг

Лабораторна робота №10, **варіант 3: BEM + @layer**.

- Демо: https://anasteiishaaaa.github.io/landing-bose/

Стек: Vite, Pug, SCSS, PostCSS (Autoprefixer)

## Команди

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run images
```

## БЕМ-блоки

`header`, `logo`, `call`, `menu`, `burger`, `hero`, `section-title`, `product-card`, `category`, `button`, `field`, `info`, `icon`, `banner`.

Батьківські блоки, які задають колонки й відступи дітей через мікси: `recommended`, `categories`, `benefits`, `contacts`.

Однакові елементи — один блок із модифікаторами (`button--dark`, `button--outline`, `categories__item--wide`, `categories__item--narrow`).

## Архітектура стилів

```text
src/styles/
├── abstracts/   змінні, mq(), rem()
├── reset/       @layer reset
├── base/        @layer base (токени, типографіка)
├── layout/      @layer layout (.l-grid, .l-section)
├── components/  @layer components (один БЕМ-блок = один файл)
├── utilities/   @layer utilities
├── _layers.scss порядок шарів
└── main.scss
```

- Порядок шарів: `reset → base → layout → components → utilities`. Він оголошений один раз у `_layers.scss`, який підключається першим.
- Пріоритет визначає порядок шарів, а не специфічність. Стилів поза шарами немає.
- Іменування: `block__element--modifier`, префікси `l-` (layout), `u-` (утиліти), `is-` / `has-` (стани).
- Блок не задає власні зовнішні відступи, їх задає батьківський блок через мікс.

## Модульна сітка

| Ширина | Колонки | Колонка | Gutter | Поля                   |
| ------ | ------- | ------- | ------ | ---------------------- |
| 320    | 2       | 130px   | 20px   | 20px                   |
| 744    | 6       | 80px    | 24px   | 72px                   |
| 1260   | 12      | 63px    | 24px   | 120px (контент 1020px) |

`.l-grid` — CSS Grid із `repeat(var(--cols), 1fr)`, `column-gap` і `padding-inline` із токенів. Вкладені списки використовують `subgrid`. Режим налагодження — клас `l-grid--debug`.

## Меню без JavaScript

`input[type="checkbox"]` + `label` + `:checked ~`. Працює з клавіатури, фокус видно.

## Перевірки

PerfectPixel (320 / 744 / 1260):

![PerfectPixel 320](screenshots/perfectPixel_320.png)
![PerfectPixel 744](screenshots/perfectPixel_744.png)
![PerfectPixel 1260](screenshots/perfectPixel_1260.png)

W3C Validator:

![W3C](screenshots/w3cvalidator.png)

PageSpeed Insights:

![PageSpeed mobile](screenshots/pagespeed_mobile.png)
![PageSpeed desktop](screenshots/pagespeed_desktop.png)
