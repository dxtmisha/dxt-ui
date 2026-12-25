# Код-ревью сущности: `InputSocial`

**Директория:** `packages/constructor/src/constructors/InputSocial/`  
**Входящие файлы с логикой:** `InputSocial.ts`, `InputSocialDesign.tsx`  
**Вспомогательные файлы:** `index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`  
**Связанные файлы:** `packages/d1/src/components/Ui/InputSocial/{D1InputSocial.vue,props.ts,properties.json,styleToken.scss}`, `packages/constructor/src/constructors/Input/InputDesignAbstract.tsx`  
**Индивидуальные отчёты:** [`code_review_InputSocial.md`](./code_review_InputSocial.md), [`code_review_InputSocialDesign.md`](./code_review_InputSocialDesign.md)  
**Дата:** 2026-12-25  
**Статус:** Fast Track (0 `P0`, 0 `P1`)

---

## 1. Executive Summary & Quality Score

**Итоговая оценка сущности `InputSocial`:** **A — 98/100**

Конструктор `InputSocial` полностью соответствует архитектуре `@dxtmisha/constructor`. Контракты `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts` и системные метки согласованы, `eslint` и `vitest` (`4/4` файла, `5/5` тестов) проходят без ошибок и предупреждений.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | 10/10 | Чистая надстройка над `InputDesignAbstract`, `FieldInclude`, `MaskInclude`, `MediaSocial` |
| Dependencies & Usages | 10/10 | 3 runtime-зависимости (`Field`, `Input`, `Mask`), 5 type-only; циклических связей нет |
| Modernity vs Legacy | 10/10 | `DesignLogicAbstract`, `InputDesignAbstract`, `mergeProps`, `computed` |
| Component / Class / Hook Design | 10/10 | Полная согласованность `InputSocialPropsBasic`, `D1InputSocial`, `InputSocialExpose` |
| Security | 10/10 | Векторы XSS/инъекций отсутствуют |
| Accessibility & ARIA | 9/10 | Базовый A11Y (`axe-core`: 0 нарушений компонента); в RTL URL-префиксы и `@handle` инвертируются (нужен `dir="ltr"` / BiDi-изоляция) |
| SSR & Isomorphism | 10/10 | Подтверждено `InputSocial.ssr.test.ts` (1/1) |
| Memory Safety | 10/10 | Все включения корректно очищаются жизненным циклом `DesignLogicAbstract` |
| Bugs & Edge Cases | 9/10 | Зафиксированы `P3` замечания по `@` между `setValue()` и вводом, а также по отображению иконок `X`/`GitHub` в Dark mode и длинным префиксам на `320px` |
| Unit Tests | 9/10 | 4/4 файла, 5/5 тестов пройдены; покрытие сценариев переключения `socialType` и BiDi стоит расширить |
| Project Rules | 10/10 | Полное соответствие `AGENTS.md`, `ai-prompt.md` и `ai-memory.md` |

---

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

No automated fixes required (code is originally clean).

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (локальная типизация):** `InputSocial.ts:239` — избыточная аннотация `Partial<Record<string, string>> | undefined` (см. [`code_review_InputSocial.md`](./code_review_InputSocial.md)).
- **`P3` (контракт маски):** несоответствие формата с `@` между `setValue('dev_account')` (`getValue() === 'dev_account'`) и вводом `'abc'` (`update:modelValue` → `'@abc'`).
- **Визуальные/UX наблюдения из браузерного тестирования (подробно в [`test-report.md`](./test-report.md)):**
  - В `RTL` (`dir="rtl"`) BiDi-инверсия URL-префиксов и `@handle` **исправлена** (`dir: 'ltr'` в `InputSocial.ts` + `direction: ltr; unicode-bidi: isolate;` и `text-align: right` в `InputSocial/style.scss`); перепроверено в Chromium, Firefox и WebKit.
  - В `Dark mode` тёмные бренд-иконки `GitHub` и `X` из `@dxtmisha/media` имеют низкий контраст на фоне `#0f172a`.
  - На узкой ширине (`320×568` и `240px`) длинный префикс `https://www.instagram.com/` полностью скрывает введённое значение `@misha_ivanov`.
  - В демо-примере `Slots` при заданном `socialType="telegram"` содержимое `#label` склеивается с `props.label` (`TelegramCustom #label Slot`).
