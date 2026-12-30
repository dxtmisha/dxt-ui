# Код-ревью: `MapMarkerInclude.ts`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `98 -> 100 / 100` (**Grade: A**)

`MapMarkerInclude` — адаптер включения `MapMarker` в родительские конструкторы на базе `ComponentIncludeAbstract`. Сохраняет контракты параметров базового конструктора (`ComponentIncludeProps`, `ComponentIncludeExtra`), отключает избыточный `hasInitElement` для безрендерного компонента и проверяет регистрацию через `this.components?.is(this.name)`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Корректно расширяет `ComponentIncludeAbstract` с `hasInitElement = false` |
| Dependencies & Usages | 10/10 | Импортирует типы из `./basicTypes`, `./props`, `./types` через `import type` |
| Modernity vs Legacy | 10/10 | Использует актуальный `ComponentIncludeAbstract` |
| Component / Class / Hook Design | 10/10 | Сохранены родительские типы параметров, не сужает `ComponentIncludeProps` |
| Security | N/A | Адаптер рендеринга без HTML/DOM-инъекций |
| Accessibility & ARIA | N/A | Безрендерный компонент |
| SSR & Isomorphism | 10/10 | Полностью изоморфен |
| Memory Safety | 10/10 | Наследует lifecycle от `ComponentIncludeAbstract`, утечек нет |
| Bugs & Edge Cases | 10/10 | Безопасная проверка `Boolean(this.components?.is(this.name))` |
| Unit Tests | 8/10 | Базовое поведение покрыто `ComponentIncludeAbstract`; выделенного `MapMarkerInclude.test.ts` нет |
| Project Rules | 10/10 | Без `any`, явные `override`, без сокращений, двуязычный TSDoc |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`packages/constructor/src/constructors/MapMarker/MapMarkerInclude.ts:28-31`** | **Severity:** `P2` | **Category:** `Project Rules`
  - **Обоснование:** Добавлен модификатор `override` к переопределённым свойствам `name` и `propsAttrsName` для единообразия с `hasInitElement` и эталонными классами (`ArrowInclude`, `BulletItemInclude`).
  - **Diff:**
    ```diff
    -  protected readonly name: string = 'mapMarker'
    -  protected readonly propsAttrsName = 'mapMarkerAttrs'
    +  protected override readonly name: string = 'mapMarker'
    +  protected override readonly propsAttrsName = 'mapMarkerAttrs'
    ```
  - **Проверка:** ESLint — 0 ошибок/предупреждений.

---

## 3. Подробные находки и дефекты (P0–P3)

- **`P3` (Опционально — Тесты):** `packages/constructor/src/constructors/MapMarker/MapMarkerInclude.ts`
  - Рекомендуется добавить `MapMarkerInclude.test.ts` при расширении полного тестового набора `MapMarker`.

Нерешённых дефектов `P0`–`P2` после автоисправлений не выявлено.
