# Отчёт визуального и функционального тестирования: D1InputFileItem

## 1. Сводка выполнения

- **Компонент:** `D1InputFileItem` (`@dxtmisha/d1`)
- **Исходный код:** [`D1InputFileItem`](../../src/components/Ui/InputFileItem), [`InputFileItem`](../../../constructor/src/constructors/InputFileItem), [`InputFileItemEvent.ts`](../../../constructor/src/constructors/InputFileItem/InputFileItemEvent.ts), [`InputFileItemFile.ts`](../../../constructor/src/constructors/InputFileItem/InputFileItemFile.ts)
- **Целевой URL:** `http://localhost:3000/component-input-file-item`
- **Материалы (`materials/`):** `Отсутствуют`
- **Дата тестирования (UTC):** `2026-12-06T10:59:00Z`
- **Окружение:** `Headless Chrome (Puppeteer / CDP, Desktop 1440×900, Tablet 768×1024, Mobile 375×812 / 320×568)`
- **Покрытие тест-кейсов:** `8 / 8` (`100%`)
- **Итог:** **8 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — все 8 сценариев `D1InputFileItem` (включая обновлённые `InputFileItemEvent` и `InputFileItemFile`) пройдены с нулевым числом ошибок консоли, `[Vue warn]` и без переполнений.

---

## 2. Матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Режим `list` во всех статусах (`idle`, `uploading`, `uploaded`, `error`) | ✅ | `idleBusy: "false"`, `uploadingBusy: "true"`, `.d1-progress` присутствует при `uploading`, кнопка `.d1-inputFileItem__buttonRetry` отображается при `error`. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Варианты `compact`, `tile`, `selected` и `isSkeleton` | ✅ | Все варианты оформления (`compact`, `tile`, `selected`) и скелетон-состояние отображаются чётко без смещений. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Переключение `disabled`/`readonly`, `expose` и UI-клики `retry`/`delete` (`InputFileItemEvent` / `InputFileItemFile`) | ✅ | `ariaDisabledAfter: "true"`, при `readonly` панель действий скрыта (`actionsAfterReadonly: false`); `expose`: `file=invoice-2026.pdf, status=error, crop=[10,15,10,15]`; прямые UI-клики по кнопкам зафиксировали `Value: retry` и `Value: delete`. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Условное монтирование и размонтирование (`v-if`) | ✅ | `unmounted: true` -> `remounted: true` без утечек и ошибок. | — |

### 2.3 Граничные случаи и устойчивость (`BND`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Узкий контейнер (`260px`) с длинным именем файла | ✅ | `boxCW: 258 === boxSW: 258`, `compCW: 218 === compSW: 218`; длинное имя `very-long-quarterly-financial-statement-2026-final-v2.pdf` аккуратно переносится. | ![TC-BND-001](./screenshots/TC-BND-001.png) |

### 2.4 Адаптивность и вьюпорты (`RSP`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптивность на `1440×900`, `768×1024`, `375×812` и `320×568` | ✅ | `overflowX: false` на всех 4 вьюпортах (`1440 === 1440`, `768 === 768`, `375 === 375`, `320 === 320`). | ![TC-RSP-002](./screenshots/TC-RSP-002.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Атрибуты `aria-busy` и `aria-disabled` | ✅ | `aria-busy="false"` для `idle`, `aria-busy="true"` для `uploading`, `aria-disabled="true"` при отключении; действия скрываются при `readonly`. | — |

### 2.6 Консоль и стабильность runtime (`LOG`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Чистота консоли и отсутствие `[Vue warn]` | ✅ | SSR `HTTP 200`; `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Проверка рефакторинга `InputFileItemEvent` и `InputFileItemFile`:** Обработчики `onRetry` / `onDelete`, чтение `file`/`status`/`crop` и форматирование размеров (`1,024 kB`, `833.984 kB`, `2 KB`) работают корректно без ошибок.
2. **Адаптивность и переносы:** Узкий контейнер (`258px`) и мобильный вьюпорт `320×568` не допускают горизонтального переполнения.
3. **Усиление демо:** Для полноты тестирования `InputFileItemFile` можно в будущем добавить на стенд пример сырого изображения (`File` типа `image/svg+xml` без `thumbnail`) и загрузку в indeterminate-режиме.
