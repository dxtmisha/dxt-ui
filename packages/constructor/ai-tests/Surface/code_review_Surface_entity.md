# Код-ревью сущности: `Surface`

**Директория:** `packages/constructor/src/constructors/Surface/`  
**Входящие файлы с логикой:** `Surface.ts`, `SurfaceDesign.tsx`  
**Вспомогательные файлы:** `index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`  
**Связанные файлы:** `packages/d1/src/components/Ui/Surface/{D1Surface.vue,props.ts,properties.json,styleToken.scss}`  
**Индивидуальные отчёты:** [`code_review_Surface.md`](./code_review_Surface.md), [`code_review_SurfaceDesign.md`](./code_review_SurfaceDesign.md)  
**Дата:** 2026-12-25  
**Статус:** Fast Track (0 `P0`, 0 `P1`)

---

## 1. Executive Summary & Quality Score

**Итоговая оценка сущности `Surface`:** **A — 100/100**

Конструктор `Surface` полностью соответствует архитектуре `@dxtmisha/constructor`. Все контракты (`SurfacePropsBasic`, `SurfaceProps`, `defaultsSurface`, `SurfaceComponents`, `SurfaceEmits`, `SurfaceExpose`, `SurfaceSlots`, `SurfaceClasses`), системные метки (`// :type [!]`, `// :default [!]`, `// :classes [!]`), структурные стили (`style.scss`) и barrel-экспорты (`index.ts`) согласованы. Линтер и все 4 тестовых файла (`18/18` тестов) проходят без ошибок и предупреждений.

Отдельное замечание уровня дизайн-системы `@dxtmisha/d1` (вне исходников конструктора `Surface`) зафиксировано в разделе 3 и подтверждено `axe-core` в ходе кроссбраузерного тестирования: низкий контраст текста `d1-cell__description` внутри `D1Surface` с модификатором `primary` в светлой теме (`3.82:1` вместо требуемых `4.5:1`).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | 10/10 | Чистая композиция `Surface` + `SurfaceDesign` + ленивый `CellInclude` |
| Dependencies & Usages | 10/10 | 1 runtime-зависимость (`Cell`), 1 type-only (`Icon`); в `constructor` и `d1` нет лишних связей |
| Modernity vs Legacy | 10/10 | `DesignLogicAbstract`, `DesignConstructorAbstract`, `mergeProps`, pure factory |
| Component / Class / Hook Design | 10/10 | Контракты `props.ts` / `types.ts` / `properties.json` синхронизированы; `style.scss` минимален |
| Security | 10/10 | Нет векторов XSS, инъекций или prototype pollution |
| Accessibility & ARIA | 10/10 (конструктор) | Сам конструктор прозрачно пробрасывает ARIA и слоты; найден `D1`-токеновый дефект контраста (см. раздел 3) |
| SSR & Isomorphism | 10/10 | Подтверждено `Surface.ssr.test.ts` (2/2) в Node-окружении без `window`/`document` |
| Memory Safety | 10/10 | Ленивая инициализация `CellInclude`, отсутствие слушателей/таймеров |
| Bugs & Edge Cases | 10/10 | Корректно обрабатываются пустой контейнер, `tag=""`, slots-only заголовок и скрытие заголовка |
| Unit Tests | 10/10 | `vitest`: 4/4 файла, 18/18 тестов пройдены; `eslint`: 0 ошибок / 0 предупреждений |
| Project Rules | 10/10 | Полное соответствие `AGENTS.md`, `ai-prompt.md` и `ai-memory.md` |

---

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

No automated fixes required (code is originally clean).

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### Замечание `P2` (слой дизайн-токенов `@dxtmisha/d1`, не конструктор `Surface`): контраст `description` в `D1Surface--primary` (Light mode)

- **Файлы:** `packages/d1/src/components/Ui/Surface/properties.json:11-18`, `packages/d1/src/components/Ui/Cell/styleToken.scss:29-37`
- **Наблюдение:** В светлой теме при `primary` + `description` элемент `.d1-surface--primary` задаёт `color: var(--d1-sys-palette-onPrimary)` (`colorOpacity: 0.92`) на фоне `rgba(30, 64, 175, 0.92)` (`#304fb5` на белом). Вложенный `.d1-cell__description` переопределяет прозрачность цвета на `var(--d1-sys-opacity-surface-medium)` (`0.64`), что даёт `#b0bce2` на `#304fb5` — контраст **3.82:1** при норме WCAG 2.2 AA **4.5:1** (`axe-core`: `color-contrast`, `serious`, воспроизведено в Chromium, Firefox и WebKit).
- **Причина не исправлялось автоматически:** Затрагивает общие дизайн-токены `D1Surface/properties.json` / `D1Cell/styleToken.scss` и требует перегенерации токенов / согласования с автором дизайн-системы.
- **Рекомендация:** Для `&--primary` в `D1Surface/properties.json` задать повышенную непрозрачность вложенного `.d1-cell__description` и `.d1-cell__caption` (например, `color-opacity: var(--d1-sys-opacity-primary-high)` или отдельный токен `onPrimary` medium) либо повысить `--d1-sys-opacity-surface-medium` для светлой схемы на тёмном primary-фоне.
