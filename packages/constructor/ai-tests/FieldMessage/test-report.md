# Отчёт о визуальном и функциональном тестировании: `FieldMessage` (`D1FieldMessage`)

## 1. Итоговая сводка

- **Целевой компонент:** `D1FieldMessage` (`@dxtmisha/d1/D1FieldMessage`), конструктор [`@dxtmisha/constructor/FieldMessage`](../../../src/constructors/FieldMessage)
- **URL тестирования:** `http://localhost:3000/component-field-message` (`packages/demo/src/pages/components/DemoFieldMessagePage.vue`)
- **Дата и время запуска:** 2026-12-25 00:44 (+07:00)
- **Среда:** macOS, встроенный Chromium-браузер, вьюпорты `1440x900`, `768x1024`, `375x812`, `320x568`
- **Покрытие:** **12 / 12** запланированных сценариев выполнены (**12 ✅ / 0 ⚠️ / 0 ❌**)
- **Вердикт:** **PASS** — визуальных, функциональных, адаптивных, доступностных и runtime-дефектов не обнаружено.
- **Примечание по среде:** Проверка в iOS Simulator не выполнялась.

---

## 2. Матрица результатов

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Начальный рендер и приоритет сообщений | ✅ | Все 10 `.d1-group` (`1280px`) отрисованы без наложений; приоритет `validation > warning > helper` скрывает низкоприоритетные сообщения. | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-1440x900.png) |
| `TC-VIS-002` | Счётчик, скелетон и слоты | ✅ | Счётчик (`FieldCounter`), `D1Skeleton` и именованные/scoped слоты отображаются корректно. | ![TC-VIS-002](./screenshots/TC-VIS-002-counter-skeleton-slots.png) |

### INT — Функциональное поведение и переходы состояний

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Интерактивные контролы | ✅ | Все переключения (`Warning`, `Validation` + `role="alert"`, `Disabled` ↔ `Force Show`, `HTML`, `Skeleton`, `Counter`, `+10` `12→22`, `Slots`, `Helper`) синхронно обновили `State` и DOM. | ![TC-INT-001](./screenshots/TC-INT-001-interactive-lifecycle.png) |
| `TC-INT-002` | Жизненный цикл и `v-if` (`Toggle Mount`) | ✅ | `Toggle Mount` размонтировал (`1→0`) и повторно смонтировал (`0→1`) `D1FieldMessage`. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | `disabled` без `forceShow` и пустые строки | ✅ | `0` элементов `.d1-fieldMessage` в `[data-testid="disabled-hidden-probe"]` и `[data-testid="empty-probe"]`. | — |
| `TC-BND-002` | `hasHtmlCode` (`false` vs `true`) и защита от инъекций | ✅ | При `has-html-code="false"` теги экранированы (`0` `<strong>`/`<em>`); при `has-html-code` отображаются доверенные `<strong>`/`<em>`/`<b>`. | ![TC-BND-002](./screenshots/TC-BND-002-html-security.png) |
| `TC-BND-003` | Граничные строки, узкий `240px`, мультиязычность и RTL | ✅ | `"A"`, `"0"`, экранированный `<b>Literal text</b>` (`0` `<b>`), перенос в `206px` (длинная и `"AAAA..."`), Unicode/emoji и `dir="rtl"` без переполнения. | ![TC-BND-003](./screenshots/TC-BND-003-multilingual-narrow.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Desktop `1440x900` | ✅ | `10` `.d1-group` (`x=80`, `width=1280`), `0` переполнений. | — |
| `TC-RSP-002` | Tablet `768x1024` | ✅ | `10` `.d1-group` (`x=16`, `width=736`), `0` переполнений. | — |
| `TC-RSP-003` | Mobile `375x812` и `320x568` | ✅ | `375x812` (`width=351`), `320x568` (`width=296`), `0` переполнений. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-375x812.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | `aria-describedby` и `role="alert"` | ✅ | `#demo-field-message-input` и `D1Input` (`[data-testid="composed-field-message"]`) корректно связывают `aria-describedby` с ID сообщений/счётчика; ошибки имеют `role="alert"`. | — |

### LOG — Консоль и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Отсутствие ошибок консоли и сетевых сбоев | ✅ | `0` ошибок консоли, `0` предупреждений Vue, `50/50` сетевых запросов успешны (`200 OK`). | — |

---

## 3. Инженерный и UX-аудит

- Инкапсуляция приоритетов (`validation > warning > helper`), автоматическое сокрытие при `disabled` без `forceShow`, формирование списка ID для `aria-describedby` в `FieldMessageInclude` и защита от XSS по умолчанию работают согласованно.

---

## 4. Журнал активных ошибок и регрессий

Активных ошибок не выявлено.
