# Код-ревью: `InputSocial.ts`

**Путь:** `packages/constructor/src/constructors/InputSocial/InputSocial.ts`  
**Дата:** 2026-12-25  
**Статус:** Fast Track (0 `P0`, 0 `P1`)

---

## 1. Executive Summary & Quality Score

**Итоговая оценка:** **A — 98/100**

`InputSocial` чисто реализует оркестратор ввода социальных сетей поверх `DesignLogicAbstract`: все 10 зависимостей в `constructorItems` отсортированы по алфавиту и передаются через ленивые геттеры, `FieldFormInclude` защищён через `canCreate`, а вычисление метаданных соцсети (`data`, `label`, `prefix`, `suffix`, `icon`, `binds`, `bindsMask`) строго следует порядку членов класса. Существенных дефектов (`P0`/`P1`/`P2`) не выявлено.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | 10/10 | Чистая композиция 10 `Field*`/`Mask` включений, `InputSocialConstructors` объявлен локально |
| Dependencies & Usages | 10/10 | Корректные границы (`@dxtmisha/media`, `@dxtmisha/functional`, `Field`, `Mask`) |
| Modernity vs Legacy | 10/10 | `DesignLogicAbstract`, `computed`, `mergeProps`, чистая фабрика `() => this.bindsMask` |
| Component / Class / Hook Design | 10/10 | Члены класса отсортированы (свойства → конструктор → `computed` → геттеры) |
| Security | 10/10 | Нет XSS, инъекций, небезопасных URL или prototype pollution |
| Accessibility & ARIA | 10/10 | Атрибуты и валидация делегированы `FieldAttributesInclude` / `FieldValidationInclude` |
| SSR & Isomorphism | 10/10 | Нет прямых DOM-вызовов; `InputSocial.ssr.test.ts` (1/1) проходит |
| Memory Safety | 10/10 | Нет утечек; жизненный цикл координируется `DesignLogicAbstract` |
| Bugs & Edge Cases | 9/10 | Контрактное расхождение с маской (`@`): `setValue('dev_account')` возвращает `'dev_account'`, тогда как ввод `'abc'` эмитит `'@abc'` (см. раздел 3) |
| Unit Tests | 9/10 | `InputSocial.unit.test.ts` (2/2) проходит; можно расширить тестами `suffix`, неизвестного `socialType` и смены режима |
| Project Rules | 10/10 | Нет сокращений, нет `any`, двуязычный TSDoc EN/RU |

---

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

No automated fixes required (code is originally clean).

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### `P3` — Избыточное расширение типа локальной переменной `socialIcons`
- **Файл:** `packages/constructor/src/constructors/InputSocial/InputSocial.ts:239`
- **Описание:** `const socialIcons: Partial<Record<string, string>> | undefined = this.props.socialIcons` расширяет ключ `InputSocialTypeValue` до `string`, хотя `this.props.socialType` уже типизирован как `InputSocialTypeValue`. Можно обращаться к `this.props.socialIcons` напрямую.

### `P3` — Непоследовательность формата значения с `@` между `setValue()` и пользовательским вводом (поведение `Mask` / `MediaSocial`)
- **Файл:** `packages/constructor/src/constructors/InputSocial/InputSocial.ts:127-137, 266-272`
- **Наблюдение:** Для `socialType="telegram"` при вводе `'abc'` событие `update:modelValue` эмитит `'@abc'`, а при программном `setValue('dev_account')` поле отображает `'@dev_account'`, но `getValue()` возвращает `'dev_account'` (без `'@'`). Поведение задаётся связкой `Mask` + `MediaSocial` (`valueDefault: '-'`, `maskVisible: false`), менять его без согласования контракта нельзя.
