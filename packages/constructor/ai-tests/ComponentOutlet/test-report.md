# Отчёт о визуальном и функциональном тестировании: `ComponentOutlet`

## 1. Сводка

| Параметр | Значение |
| --- | --- |
| Компонент | `ComponentOutlet` (`packages/constructor/src/constructors/ComponentOutlet`, `packages/d1/src/components/Ui/ComponentOutlet`) |
| Стенд | `http://localhost:3000/component-component-outlet` (`@dxtmisha/demo`) |
| Дата прогона | 24.12.2026 |
| Браузер и окружение | Встроенный браузер (macOS, `1440×900`, `375×812`, `320×568`, светлая/тёмная тема, LTR/RTL) |
| Данные бэкенда | Не используются |
| Итог | **8 ✅ / 0 ⚠️ / 0 ❌** |
| Связанное код-ревью | [code_review_ComponentOutlet_entity.md](./code_review_ComponentOutlet_entity.md) — **A (100/100)** |
| Качество кода | `vitest`: 5/5 файлов (45/45 PASS), `eslint`: 0 ошибок, `vue-tsc`: 0 ошибок |

**Не проверялось:** `iOS Simulator` (`CoreSimulatorService` недоступен в песочнице), `Firefox`, `WebKit desktop`, скринридер.

## 2. Матрица проверок

### VIS — Визуальный рендер и темы

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-VIS-001` | Разрешённые компоненты без лишних обёрток | ✅ | Все 10 секций отрендерены чисто; `.d1-componentOutlet` навешивается прямо на корневые элементы (`D1Button`, `D1Chip`, `D1Badge`, `D1Alert`, scoped card) без промежуточных обёрток |
| `TC-VIS-002` | Светлая и тёмная темы | ✅ | `Theme: Light → Dark` применяет `<html class="d1-dark">`; все кнопки, чипы, бейджи, `disabled`, switch, fallback-блоки и пресеты читаемы |

### INT — Интерактивность и жизненный цикл

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-INT-001` | Динамическое переключение, слияние `props`, события и слоты | ✅ | Композиция кликов `["attrs", "props", "attrs", "props"]`, `update:modelValue` на switch (`true/false`), слоты `#default`/`#body`/`#trailing` и scoped slot (`Header #7` / `Status: active \| Doubled: 14`), все 5 пресетов (включая `Unknown (Fallback)`) — PASS |
| `TC-INT-002` | `expose.getElement()` и `v-if` mount/unmount | ✅ | `Inspect Element` возвращает `<button ... d1-componentOutlet>` (`matches elementHtml=true`); `Unmount Outlet` → `undefined (unmounted)`, `Mount Outlet` → `Active <span>` |

### BND — Граничные значения

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-BND-001` | Fallback-слот, пустое/пробельное имя, числа, Unicode, XSS | ✅ | Неизвестные/пустые/пробельные имена рендерят fallback `#default`; `0`, `-5`, `12.5` и `Tiếng Việt / Кириллица / 🚀` отображаются корректно; `<img src=x onerror=alert(1)>` экранирован (`0` тегов `<img>`); длинный токен переносится внутри `206×112` (`214×112` на `320 px`) |

### RSP — Адаптивность и RTL

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-RSP-001` | `375×812` и `320×568` | ✅ | `0 px` переполнения слева и справа на обеих ширинах (`main`: `351 px` и `296 px`) |
| `TC-RSP-002` | RTL (`dir="rtl"`) | ✅ | Переключено `Direction: LTR → RTL` и обратно; все элементы корректно отзеркалены (`Default Outlet Button`: `x: 0 → 1088.21`, Alert `Action`: `x: 1184 → 16`), `0 px` переполнения |

### A11Y — Доступность

Собственного DOM-элемента компонент не создаёт; роли и ARIA-атрибуты (`role="button"`, `role="alert"`, `disabled`) прозрачно пробрасываются в разрешённый компонент.

### LOG — Консоль и сеть

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-LOG-001` | Ошибки консоли и запросы | ✅ | HTTP `200`, `0` ошибок консоли / предупреждений Vue, `50/50` запросов успешно |

## 3. Инженерный и UX-аудит

`ComponentOutlet` работает строго по контракту: без лишних обёрток, с корректным слиянием `props`, композицией событий, пробросом слотов и надёжным fallback на `#default`.

## 4. Открытые замечания

Дефектов и блокирующих замечаний нет.
