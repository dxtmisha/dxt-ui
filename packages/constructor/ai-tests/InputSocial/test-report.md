# Отчёт о тестировании: `InputSocial` (`D1InputSocial`)

## 1. Краткое резюме

- **Объект тестирования:** `packages/constructor/src/constructors/InputSocial` → `packages/d1/src/components/Ui/InputSocial/D1InputSocial.vue`
- **URL:** `http://127.0.0.1:4173/component-input-social` (`packages/demo/src/pages/components/DemoInputSocialPage.vue`)
- **Дата и время запуска:** 2026-12-25 08:27 +07:00
- **ОС:** macOS
- **Браузерная матрица:**
  - Chromium `159.0.8154.113` (system Chrome, Blink) — полный прогон
  - Firefox `162.0.1` (Gecko) — ключевые сценарии + Light/Dark `axe-core` + проверка реальной вставки `Meta+C`/`Meta+V`
  - WebKit `27.2` — ключевые сценарии + Light/Dark `axe-core`
  - iOS Simulator (`xcrun simctl`) — **не выполнялся** (инструмент недоступен в окружении)
- **Темы и режимы:** Light, Dark, RTL (`dir="rtl"`), `forced-colors: active`
- **Покрытие:** 18 тест-кейсов (`✅ 15 / ⚠️ 3 / ❌ 0`)
- **Итог:** Функциональность `InputSocial` работает стабильно во всех 3 браузерах (`0` ошибок консоли, `0` `pageerror`, `0` упавших запросов, `0` компонентных нарушений `axe-core` в Light и Dark). Замечание `TC-VIS-005` (RTL BiDi) **исправлено** и перепроверено в Chromium, Firefox и WebKit. Остались 3 предупреждения/UX-наблюдения: низкий контраст иконок `GitHub`/`X` в Dark mode, усечение текста длинным префиксом `Instagram` на `320px` (плюс склейка слота `#label` в демо) и предупреждение оболочки демо (`document-title` / Quirks Mode).

---

## 2. Матрица результатов

### VIS — Визуальный рендеринг и соответствие дизайн-токенам

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Социальные сети (`telegram`, `github`, `youtube`, `instagram`, `vk`, `discord`) | ✅ | Все 6 полей отображают корректные `label`, `prefix`, иконки и значения в Chromium, Firefox, WebKit. | ![TC-VIS-001](./screenshots/TC-VIS-002-chromium-light-top-1440x900.png) |
| `TC-VIS-002` | Состояния (`success`, `loading`, `disabled`, `readonly`, `validationMessage`, `isSkeleton`) | ✅ | Все состояния корректно визуализированы; отображается `Username is required` и скелетон. | ![TC-VIS-002](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) |
| `TC-VIS-003` | Слоты `#label` и `#caption` | ⚠️ | Оба слота рендерятся, но при `socialType="telegram"` содержимое `#label` отображается вплотную к `props.label` (`TelegramCustom #label Slot`), а `#caption` — вплотную к `@slot_user` (`@slot_userCustom #caption`). | ![TC-VIS-003](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) |
| `TC-VIS-004` | Тёмная тема (`Dark mode`) | ⚠️ | Тексты, фоны и границы корректно адаптированы, однако тёмные бренд-иконки `GitHub` и `X` (из `@dxtmisha/media`) имеют низкий контраст на фоне `#0f172a`. | ![TC-VIS-004](./screenshots/TC-VIS-003-chromium-dark-full-1440x900.png) |
| `TC-VIS-005` | RTL (`dir="rtl"`) | ✅ | **Исправлено:** во всех 3 браузерах `prefixDir: 'ltr'`, `prefixBidi: 'isolate'`, `maskHasDirLtr: true`, `inpDir: 'ltr'`, `inpBidi: 'isolate'`, `inpAlign: 'right'`, `overflow: false`. Префиксы (`https://t.me/`, `https://github.com/`, `https://www.youtube.com/@`, `https://www.instagram.com/`, `https://vk.com/`) и значения (`@custom_handle`, `@slot_user`, `@dxtmisha`) отображаются без инверсии. | ![TC-VIS-005](./screenshots/TC-VIS-005-chromium-rtl-1440x900.png) |

### INT — Функциональное поведение и реальный ввод

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Telegram: очистка, ввод (`my_new! @user123`), `Backspace`, замена | ✅ | `tgInitial: '@dxtmisha'` → `tgAfterCancel: '@'` (`Telegram:`) → `tgAfterType: '@my_newuser123'` (недопустимые `!`, пробел, повторный `@` отфильтрованы) → `tgAfterBackspace: '@my_newuser12'` → `tgAfterReplace: '@replaced_user'` во всех 3 браузерах. | — |
| `TC-INT-002` | Вставка (`paste`) в Telegram | ✅ | Chromium/WebKit (синтетический `ClipboardEvent`): `@pasted_tg_99`. Firefox (синтетический `DataTransfer` игнорируется Gecko): `@`; перепроверено **реальной вставкой** (`isTrusted: true`, `Meta+C`/`Meta+V`) — работает идентично plain `<input>` (`@rea` vs `rea`). | — |
| `TC-INT-003` | YouTube: ввод никнейма | ✅ | `ytAfterType: 'my_channel'`, `v-model`: `YouTube: my_channel` во всех 3 браузерах. | — |
| `TC-INT-004` | Переключение `socialType` и `socialIcons` | ✅ | `Telegram` → `GitHub` (`prefix: https://github.com/`, `icon: code`, `val: customhandle` без `_`) → `Instagram` (`prefix: https://www.instagram.com/`, `val: @custom_handle`) → `None (Plain Input)` (`hasMask: false`, свободный ввод `plain user !@#`) во всех 3 браузерах. | ![TC-INT-004](./screenshots/TC-RSP-001-chromium-375x812.png) |
| `TC-INT-005` | Динамические `disabled` / `readonly` | ✅ | `disBefore: false` → `disAfter: true`; `roBefore: false` → `roAfter: true` во всех 3 браузерах. | — |
| `TC-INT-006` | `Expose` (`setValue`, `clear`, `checkValidity`) | ✅ | `setValue('dev_account')` → `input: '@dev_account'`, `Expose state: value=dev_account, valid=true`; `clear()` → `input: '@'`, `value=undefined, valid=true` во всех 3 браузерах. *(Замечание `P3`: `getValue()` без `@`, тогда как ввод эмитит `'@abc'`.)* | — |
| `TC-INT-007` | События (`focus`, `input`, `change`, `blur`, `update:modelValue`) | ✅ | `Last Event: update:modelValue`, `Last Payload: {"val":"@abc"}` во всех 3 браузерах. | — |

### BND — Граничные случаи и жизненный цикл

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Узкий контейнер (`240px`) | ✅ | `width: 240`, `scrollWidth: 238`, `clientWidth: 238`, `overflow: false` во всех 3 браузерах. Визуально длинный префикс оставляет мало места для самого значения (см. `TC-RSP-001`). | ![TC-BND-001](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) |
| `TC-BND-002` | Монтирование / размонтирование (`v-if`) | ✅ | `lifecycleBefore: 2` → `lifecycleUnmounted: 1` → `lifecycleRemounted: 2` во всех 3 браузерах. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Reflow на `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568` | ✅ | `overflow: false` на всех ширинах (Chromium: 5/5, Firefox: 2/2, WebKit: 2/2). Примечание: на `320×568` длинный префикс `https://www.instagram.com/` полностью скрывает введённый `@misha_ivanov`. | ![TC-RSP-001-320](./screenshots/TC-RSP-001-chromium-320x568.png) |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | `axe-core` WCAG 2.2 AA (Light и Dark) | ✅ | **`0` компонентных нарушений** в Chromium, Firefox и WebKit в обеих темах (единственное замечание `document-title` относится к оболочке `packages/demo/index.html`). | ![TC-A11Y-001](./screenshots/TC-VIS-004-chromium-dark-top-1440x900.png) |
| `TC-A11Y-002` | `forced-colors: active` | ✅ | Чёткие системные границы и читаемый текст на всех полях `D1InputSocial` (Chromium). | ![TC-A11Y-002](./screenshots/TC-A11Y-001-chromium-forced-colors.png) |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Ошибки консоли, `pageerror`, сетевые сбои | ⚠️ | Chromium/WebKit: `0` ошибок, `0` предупреждений, `0` `pageerror`, `0` failed requests. Firefox: `0` ошибок, `1` предупреждение о Quirks Mode (`packages/demo/index.html` без `<!DOCTYPE html>`). | — |

---

## 3. Инженерный и UX-аудит

1. **BiDi в RTL (`TC-VIS-005`, исправлено):** в `InputSocial.ts` добавлен `dir: 'ltr'` для `binds` и `bindsMask.maskAttrs` при выбранном `socialType`, в `InputSocial/style.scss` добавлены `direction: ltr; unicode-bidi: isolate;` для префикса/суффикса и `text-align: right` в `[dir="rtl"]` для `.d1-mask--dir--ltr`. Подтверждено в Chromium, Firefox и WebKit.
2. **Контраст иконок `GitHub` / `X` в Dark mode (`TC-VIS-004`, `P2`, `@dxtmisha/media`):** тёмные монохромные логотипы плохо читаются на `#0f172a`. Рекомендуется добавить dark-версию или `currentColor` для монохромных иконок.
3. **Длинные префиксы на мобильных ширинах (`TC-RSP-001`, `P3`):** `https://www.instagram.com/` на `320px` занимает почти всю ширину поля и прячет текст пользователя. Возможная оптимизация — укоротить отображаемый префикс на узких контейнерах или скрывать `https://www.`.
4. **Оболочка демо (не баг компонента):** `packages/demo/index.html` не содержит `<!DOCTYPE html>` и `<title>` (`document-title` в `axe-core`, Quirks Mode в Firefox).
5. **Непроверенное окружение:** проверка в iOS Simulator (`xcrun simctl`) не выполнялась (инструмент отсутствует).

---

## 4. Активный журнал дефектов

Активных блокирующих дефектов (`❌` / `P0` / `P1`) не зафиксировано. Замечания `⚠️` перечислены в разделе 3.
