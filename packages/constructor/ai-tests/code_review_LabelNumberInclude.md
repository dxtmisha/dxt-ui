# Код-ревью: `LabelNumberInclude.ts`

- **Файл:** `packages/constructor/src/classes/LabelNumberInclude.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Ревизия:** `af425be36`
- **Дата:** 2026-12-20
- **Статус:** Fast Track (0 `P0`, 0 `P1`) — добавлен в `packages/constructor/ai-review.md`

---

## 1. Резюме и оценка качества

**Итоговая оценка:** **A — 96 / 100** (правок `P2` не потребовалось)

`LabelNumberInclude` является минималистичной и чистой надстройкой над `LabelInclude`: корректно ограничивает числовые метки через `toNumberByMax`, лениво обращается к `GeoRef.getLanguage().value` только при включённом `formatting` и отсутствии явного `language`, не имеет утечек памяти, SSR-проблем и уязвимостей XSS при корректных входных типах.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое наследование от `LabelInclude`, один метод `getNumber()` |
| Dependencies & Usages | A | Используется в `Badge.ts`; без циклических runtime-импортов |
| Modernity vs Legacy | A | Реактивный `computed`, `import type` для скелетона и типов |
| Component / Class / Hook Design | A | Полные типы параметров, явный тип возврата `string \| undefined` |
| Security | A | `isNumber()` + `toNumberByMax()` не пропускают HTML; есть `P3` замечание про `innerHTML` в базовом классе |
| Accessibility & ARIA | N/A | Форматирование текста; ARIA контролируется вызывающим конструктором |
| SSR & Isomorphism | A | Проверено тестами в Node SSR (нет обращений к DOM) |
| Memory Safety | A | `computed` создаётся в области эффектов вызывающего скоупа (`DesignLogicAbstract.scope`) |
| Bugs & Edge Cases | B+ | Внешний `toNumberByMax` превращает нечисловой `labelMax` в `0+` |
| Unit Tests | A | 16/16 тестов в `LabelNumberInclude.test.ts` пройдены без предупреждений |
| Project Rules | A | Двуязычный TSDoc, без `any`, без сокращений |

---

## 2. Применённые немедленные правки (`P2`)

Автоматические правки не потребовались (исходный код чист).

---

## 3. Подробные замечания и дефекты (`P0`–`P3`)

### `P3` — Нечисловой `labelMax` в `@dxtmisha/functional-basic` даёт `'0+'`
- **Файл:** `packages/constructor/src/classes/LabelNumberInclude.ts:64-71` (первопричина: `packages/functional-basic/src/functions/toNumberByMax.ts:38-43`)
- **Описание:** При `label: 10` и невалидной строке `labelMax: 'abc'` вызов `toNumber('abc')` возвращает `0`. Условие `Boolean(max || max === 0) && numericMax < numericValue` становится истинным (`0 < 10`), и метка рендерится как `'0+'`.
- **Почему важно:** Ошибочная строка в `labelMax` должна либо игнорироваться (возвращая `'10'`), либо валидироваться `isNumber(max)`. Поскольку `toNumberByMax` находится в другом пакете (`@dxtmisha/functional-basic`), в рамках текущего ревью код не изменялся.

### `P3` — Передача обычной числовой строки через `innerHTML` в `LabelInclude`
- **Файл:** `packages/constructor/src/classes/LabelNumberInclude.ts:49` -> `packages/constructor/src/classes/LabelInclude.ts:278-286`
- **Описание:** `LabelNumberInclude` передаёт `computed(() => this.getNumber())` в параметр `labelReplacing`, который `LabelInclude.initLabelReplacing()` рендерит как `<span innerHTML={...}>`.
- **Почему важно:** Эксплуатируемого XSS нет, так как `isNumber()` допускает только конечные числа, `bigint` и `/^[+-]?[0-9]+(\.[0-9]+)?$/`, а `toNumberByMax()` формирует только цифры, разделители `Intl.NumberFormat` и `'+'`. Тем не менее каждая числовая метка создаёт лишний вложенный `<span>` и может вызывать ложные срабатывания SAST-проверок на `innerHTML`.

### `P3` — Отбрасывание замыкающих нулей в числовых строках
- **Файл:** `packages/constructor/src/classes/LabelNumberInclude.ts:64-71`
- **Описание:** `isNumber('12.50')` возвращает `true`, после чего `toNumber('12.50')` возвращает `12.5`, отображая `'12.5'`. Для счётчиков это ожидаемо, но для строк с фиксированной точностью может быть нежелательно.
