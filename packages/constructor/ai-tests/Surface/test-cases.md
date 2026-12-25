# Спецификация тестирования: `Surface` (`D1Surface`)

**Конструктор:** `packages/constructor/src/constructors/Surface`  
**UI-обёртка:** `packages/d1/src/components/Ui/Surface/D1Surface.vue`  
**Демо-страница:** `http://127.0.0.1:4173/component-surface` (`packages/demo/src/pages/components/DemoSurfacePage.vue`)  
**Язык отчёта:** русский  
**Дата:** 2026-12-25

---

## Матрица окружений

| Браузер / движок | Область проверки |
| --- | --- |
| Chromium (Chrome 159, Blink) | Полный прогон `VIS`, `INT`, `BND`, `RSP` (`1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`), `A11Y` (`axe-core` Light + Dark, `forced-colors`), RTL, `LOG` |
| Firefox (162, Gecko) | Ключевые проверки `VIS` (Light + Dark), `INT`, `BND`, `RSP` (`1440×900`, `375×812`), `A11Y` (`axe-core` Light + Dark), RTL, `LOG` |
| WebKit (27.2) | Ключевые проверки `VIS` (Light + Dark), `INT`, `BND`, `RSP` (`1440×900`, `375×812`), `A11Y` (`axe-core` Light + Dark), RTL, `LOG` |
| iOS Simulator (`xcrun simctl`) | Недоступен в текущем окружении |

---

## VIS — Визуальный рендеринг и соответствие дизайн-токенам

### [TC-VIS-001] Базовая панель (только слот `default`)
- Priority: P1
- Expected: Рендерится `.d1-surface__body`, элемент `.d1-surface__head` отсутствует.

### [TC-VIS-002] Заголовок через пропсы (`label`, `description`, `caption`, `icon`, `iconTrailing`)
- Priority: P1
- Expected: Рендерится `.d1-surface__head`, отображаются `Account Settings`, `Manage your profile and security preferences.`, `Required` и 2 иконки `.d1-icon`.

### [TC-VIS-003] Заголовок через слоты (`#label`, `#description`, `#caption`, `#trailing`, `#body`)
- Priority: P1
- Expected: Все 5 слотов `Cell` пробрасываются корректно и отделены от `.d1-surface__body`.

### [TC-VIS-004] Варианты оформления (`default`, `primary`, `secondary`, `blur`), элевация (`sm`, `md`, `lg`) и 24 палитры
- Priority: P1
- Expected: Применяются ожидаемые фоны, границы, `backdrop-filter: blur(8px)`, `border-radius` (`8px` / `16px` / `24px`), `box-shadow` и все 24 палитры.

### [TC-VIS-005] Тёмная тема (`Dark mode`) и RTL (`dir="rtl"`)
- Priority: P1
- Expected: Корректная инверсия фонов/цветов в тёмной теме, `direction: rtl` без горизонтального переполнения.

### [TC-VIS-006] Полиморфные теги контейнера (`section`, `article`, `aside`)
- Priority: P2
- Expected: Одинаковые вычисленные `color`, `backgroundColor`, `fontFamily`, `fontSize` для всех тегов контейнера.

---

## INT — Функциональное поведение и состояния

### [TC-INT-001] Переименование заголовка, переключение `blur`, скрытие/показ заголовка
- Priority: P1
- Expected: Кнопка `Rename Head` меняет текст на `Renamed Settings`; `Blur: Off` добавляет `.d1-surface--blur`; `Hide Head` удаляет `.d1-surface__head` при сохранении `.d1-surface__body`; `Show Head` возвращает заголовок.

### [TC-INT-002] Монтирование / размонтирование (`Lifecycle`)
- Priority: P1
- Expected: `Unmount Surface` удаляет панель из DOM, `Mount Surface` возвращает её без ошибок.

### [TC-INT-003] Проброс `iconAttrs` и `captionDecorative`
- Priority: P2
- Expected: Атрибут `data-surface-icon="marked"` присутствует на иконке, декоративный `caption` имеет `aria-hidden="true"`.

---

## BND — Граничные случаи

### [TC-BND-001] Пустой `D1Surface`
- Priority: P2
- Expected: `0` дочерних элементов внутри корневого узла.

### [TC-BND-002] Длинная неразрывная строка в заголовке и узкий контейнер (`240px`)
- Priority: P1
- Expected: Отсутствие горизонтального переполнения (`scrollWidth <= clientWidth`).

---

## RSP — Адаптивность

### [TC-RSP-001] Проверка reflow на `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`
- Priority: P1
- Expected: Отсутствие горизонтального скролла страницы (`scrollWidth <= innerWidth`).

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Связывание `labelId` / `descriptionId`
- Priority: P1
- Expected: В DOM присутствуют `#surface-label-id` и `#surface-description-id` с корректным текстом.

### [TC-A11Y-002] `axe-core` WCAG 2.2 AA (Light и Dark)
- Priority: P1
- Expected: `0` нарушений доступности, относящихся к `D1Surface`.

### [TC-A11Y-003] Режим повышенной контрастности (`forced-colors: active`)
- Priority: P2
- Expected: Чёткие системные границы и читаемый текст на всех карточках `D1Surface`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Ошибки консоли, `pageerror` и сетевые сбои
- Priority: P1
- Expected: `0` ошибок консоли, `0` `pageerror`, `0` упавших запросов.
