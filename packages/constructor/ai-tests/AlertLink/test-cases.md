# Спецификация тестов: AlertLink (`D1AlertLink`)

- **Конструктор:** `packages/constructor/src/constructors/AlertLink`
- **UI-обёртка:** `packages/d1/src/components/Ui/AlertLink/D1AlertLink.vue`
- **Демо-страница:** `http://localhost:3001/component-alert-link` (`packages/demo/src/pages/components/DemoAlertLinkPage.vue`)

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P1): базовый рендеринг, числовые форматы (`0`, `-3.14`), `divider: true/false` (`1440×900`).
- `TC-VIS-002` (P1): навигация (`href`, `target="_blank"`, `to`), слоты и встраивание в `D1Alert`.
- `TC-VIS-003` (P2): `Toggle Divider` и перенос в узком контейнере.

## INT — Функциональное поведение
- `TC-INT-001` (P1): клик по action-only ссылкам (`value`, `detail`), `expose`, `Unmount`/`Mount`.
- `TC-INT-002` (P1): переходы по `#hash`, внешним ссылкам и `router` (`to`).
- `TC-INT-003` (P1): клавиатурная активация (`Tab` + `Enter` / `Space`).

## BND — Граничные значения и безопасность
- `TC-BND-001` (P1): пустые ссылки, число `0`, длинный текст, неразрывный токен, Unicode/emoji, XSS.

## RSP — Адаптивность
- `TC-RSP-001` (P2): планшет `768×1024`.
- `TC-RSP-002` (P1): мобильный `375×812`.
- `TC-RSP-003` (P1): узкий мобильный `320×568`.

## A11Y — Доступность
- `TC-A11Y-001` (P0): `role="button"`/`tabindex="0"` на action-only ссылках; отсутствие на `href`/`to`.
- `TC-A11Y-002` (P1): видимый `:focus-visible` и контраст.

## LOG — Консоль, сеть и SSR
- `TC-LOG-001` (P1): ошибки консоли, предупреждения Vue и сетевые запросы (`>= 400`).
- `TC-LOG-002` (P1): SSR-изоморфизм (`AlertLink.ssr.test.ts`).
