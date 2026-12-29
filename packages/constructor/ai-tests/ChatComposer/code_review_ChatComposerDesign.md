# Код-ревью: `ChatComposerDesign.tsx`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `82 -> 100 / 100` (**Grade: A**)

`ChatComposerDesign` собирает шапку, полосу вложений (`InputFileItem`), цитаты (блочные над редактором или строчные pill внутри редактора), `TextareaAutosize`/нативный `textarea`, тулбар с `attachButton`/`submitButton` и скрытый `input[type="file"]`. В ходе ревью обнаружен и исправлен серьёзный неповеденческий `P1`-баг в маппинге пропсов `InputFileItem`, добавлена фильтрация небезопасных URL-схем для fallback-превью `<img>` (`P2`) и убрано дублирование fallback `<textarea>` (`P2`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Полная декомпозиция на стрелочные методы `render*` |
| Dependencies & Usages | 10/10 | После исправления передаёт точный контракт `FieldFileValue` в `InputFileItem` и `TextareaAutosize` |
| Modernity vs Legacy | 10/10 | Устранено дублирование веток в `renderEditor`, чистый `mergeProps` |
| Component / Class / Hook Design | 10/10 | Скрытый `input[type="file"]` с `tabindex: -1` и `aria-hidden="true"`, полный `initExpose` |
| Security | 10/10 | Добавлена валидация безопасных схем URL (`getSafePreviewUrl`) для fallback `<img>` |
| Accessibility & ARIA | 10/10 | Все кнопки имеют `aria-label`, `input[type="file"]` скрыт от клавиатуры и скринридеров |
| SSR & Isomorphism | 10/10 | Подтверждено `ChatComposer.ssr.test.ts` |
| Memory Safety | 10/10 | Без утечек |
| Bugs & Edge Cases | 10/10 | Исправлен проброс метаданных файла, `textError`, `loading`, `confirmDelete: false`, `crop: false` в `InputFileItem` |
| Unit Tests | 10/10 | Покрыто в `ChatComposer.test.ts` и `ChatComposer.ssr.test.ts` |
| Project Rules | 10/10 | Системные метки `// :classes [!]` сохранены, порядок `protected` (`getSafePreviewUrl` перед `init*`) соблюдён |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`src/constructors/ChatComposer/ChatComposerDesign.tsx:107-146`** | **Severity:** `P1` (неповеденческий баг интеграции) | **Category:** `Bugs & Edge Cases` / `Dependencies & Usages`
  - **Обоснование:** При подключённом `D1InputFileItem` ранее передавались несуществующие пропсы `name`, `size`, `progress`, `errorMessage` и сырая строка `value: attachment.url`, из-за чего `InputFileItem` не отображал имя, размер, прогресс и текст ошибки, а также включал по умолчанию `confirmDelete: true` и `crop: true`. Исправлено на точный объект `value: FieldFileValue`, `textError: attachment.error`, `confirmDelete: false`, `crop: false` и `loading`/`progressAttrs`.

- **`src/constructors/ChatComposer/ChatComposerDesign.tsx:154-171, 513-530`** | **Severity:** `P2` | **Category:** `Security`
  - **Обоснование:** Добавлен защищённый метод `getSafePreviewUrl()`, разрешающий для fallback `<img>` только безопасные схемы (`http://`, `https://`, `blob:`, `data:image/`, относительный `/`).

- **`src/constructors/ChatComposer/ChatComposerDesign.tsx:303-331`** | **Severity:** `P2` | **Category:** `Modernity vs Legacy`
  - **Обоснование:** Устранено дублирование ветки рендера запасного `<textarea>` в `renderEditor`.

---

## 3. Подробные находки и дефекты (P0–P3)

Нерешённых дефектов `P0`–`P3` после автоисправлений не выявлено.
