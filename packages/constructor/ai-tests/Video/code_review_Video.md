# Код-ревью: `Video.ts`

## 1. Итоговая оценка и сводка

- **Итоговая оценка**: **A (98 / 100)** *(начальная: 94 / 100 → после автоисправлений: 98 / 100)*
- **Файл**: `packages/constructor/src/constructors/Video/Video.ts`
- **Статус**: Fast Track (0 нерешённых `P0`, 0 нерешённых `P1`)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чистый оркестратор `DesignLogicAbstract`, все 8 зависимостей отсортированы по алфавиту и инъектируются через `constructors` |
| Dependencies & Usages | A | Lazy-геттеры `() => this.i(...)`, `canCreate` на `image`, отсутствие прокси-геттеров |
| Modernity vs Legacy | A | Строгий `DesignLogicAbstract`, `AriaStaticInclude`, `TextInclude` |
| Component / Class / Hook Design | A | Кастомная панель рендерится для `direct` (или явного `#controls`), сторонние хостинги используют стандартные контролы |
| Security | A | Безопасное прокидывание дескрипторов |
| Accessibility & ARIA | A | `role="region"`, `aria-label`, `aria-busy`, `aria-disabled`, `aria-readonly`, `tabindex` |
| SSR & Isomorphism | A | Полная SSR-совместимость (`Video.ssr.test.ts` в Node без DOM) |
| Memory Safety | A | Координация жизненного цикла через `DesignLogicAbstract` |
| Bugs & Edge Cases | A | Устранено дублирование расчёта скелетона и исправлен `slotData.togglePictureInPicture` |
| Unit Tests | A | Покрыто `Video.unit.test.ts`, `Video.test.ts`, `Video.ssr.test.ts` |
| Project Rules | A | `VideoConstructors` объявлен локально, без маппинга классов из `properties.json` |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

1. **`Video.ts:258` (`P2` — Deduplication)**: В геттере `classes` заменено дублирующее выражение `Boolean(this.props.isSkeleton) || skeleton.isSkeleton()` на вызов `this.isSkeletonActive()`.
2. **`Video.ts:378` (`P1` — Bugs & Edge Cases)**: В `slotData.togglePictureInPicture` подключён `engine.togglePictureInPicture` вместо `engine.requestPictureInPicture`.

## 3. Подробные замечания и дефекты (`P0`–`P3`)

- **`P0` / `P1` / `P2` (нерешённые)**: отсутствуют.
- **`P3`**: Замечаний нет.
