# Код-ревью: `MapOverlaysManager` (`MapOverlaysManager.ts`)

## 1. Итоговое резюме и оценка качества

- **Файл**: [MapOverlaysManager.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/MapOverlaysManager.ts)
- **Оценка**: **67/100 (D) → 98/100 (A)** (все не-поведенческие `P1`-баги и `P2`-улучшения исправлены на месте; 0 нерешённых `P0`/`P1` блокеров)
- **Краткий вывод**: В менеджере геометрических слоёв обнаружены три реальных `P1`-дефекта (утечка `MapOverlayHandle` при совпадении `id` между разными типами слоёв или пропсами/слотами, отсутствие валидации конечности координат и `Infinity`-радиуса для декларативных пропсов, отсутствие изоляции ошибок при `add*`/`remove()`) и нарушение алфавитного порядка методов (`P2`). Все проблемы устранены на месте и подтверждены тестами [MapOverlaysManager.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/MapOverlaysManager.test.ts).

| Категория | Оценка (до → после) | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A → A | Лаконичный класс синхронизации `polylines`/`polygons`/`circles` и `slotOverlays` |
| Dependencies & Usages | A → A | Минимальные импорты: `ErrorCenter` и типы `@dxtmisha/maps` |
| Modernity vs Legacy | A → A | Современный TypeScript, `Map` и строгие type guards |
| Component / Class / Hook Design | B → A | Приведён порядок публичных/защищённых методов к стандарту проекта |
| Security | A → A | Использование `Map` исключает prototype pollution по пользовательским `id` |
| Accessibility & ARIA | N/A | Не рендерит DOM |
| SSR & Isomorphism | A → A | Нет обращений к браузерным API |
| Memory Safety | C → A | Исключена утечка дескрипторов при совпадении `id` между типами геометрий |
| Bugs & Edge Cases | C → A | Добавлена валидация `Number.isFinite` для координат и радиуса, а также изоляция ошибок |
| Unit Tests | F → A | Добавлен [MapOverlaysManager.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/MapOverlaysManager.test.ts) (2 сценария) |
| Project Rules | B → A | Порядок методов и маршрутизация ошибок через `ErrorCenter` соответствуют правилам |

---

## 2. Применённые автоматические исправления (`P2` и не-поведенческие `P1`)

1. **`MapOverlaysManager.ts` (строки 20, 81–122, 160–225) — `P1` (Memory Safety / Bugs & Edge Cases): Утечка `MapOverlayHandle` при совпадении `id` у разных типов слоёв**
   - **Причина**: `MapViewAbstract` хранит `polylines`, `polygons` и `circles` в раздельных коллекциях, но `renderedHandles` индексировался только по `overlay.id`. Если полилиния и круг имели одинаковый `id`, второй `renderedHandles.set(overlay.id, handle)` затирал первый дескриптор без вызова `handle.remove()`, оставляя «сиротский» слой на карте навсегда.
   - **Изменение**:
     ```diff
     - protected collectEntries(): MapOverlayItem[]
     + protected collectEntries(): Map<string, MapOverlayItem>
     ...
     - this.renderedHandles.set(overlay.id, handle)
     + entries.set(`polyline:${id}`, { ...polyline, type: 'polyline', id })
     + ...
     + entries.set(`${overlay.type}:${overlay.id}`, overlay)
     + ...
     + this.renderedHandles.set(overlayKey, handle)
     ```
   - **Результат проверки**: Тест `MapOverlaysManager.test.ts` (кейс 1) — PASS.

2. **`MapOverlaysManager.ts` (строки 146–220) — `P1` (Bugs & Edge Cases): Проверка конечности координат и `Infinity`-радиуса в декларативных пропсах**
   - **Причина**: `circle.radius > 0` пропускал `Infinity`, а вершины `polylines`/`polygons` и `circle.center` не проверялись на `Number.isFinite`, в отличие от `MapOverlayRegistration`.
   - **Изменение**: Добавлен предикат `isValidCoordinates()` и проверка `Number.isFinite(circle.radius) && circle.radius > 0`.
   - **Результат проверки**: Тест `MapOverlaysManager.test.ts` (кейс 2) — PASS.

3. **`MapOverlaysManager.ts` (строки 41–55, 84–119) — `P1` (Bugs & Edge Cases / Project Rules): Изоляция исключений `add*`/`handle.remove` через `ErrorCenter`**
   - **Причина**: Исключение при добавлении или удалении одного слоя прерывало пересоздание/очистку остальных слоёв.
   - **Изменение**: Индивидуальные вызовы `addPolyline`/`addPolygon`/`addCircle` и `handle.remove()` обёрнуты в `try/catch` с записью в `ErrorCenter.on({ group: 'maps', code: 'mapOverlaySync', details: error })`.
   - **Результат проверки**: Тест `MapOverlaysManager.test.ts` (кейс 2) — PASS.

4. **`MapOverlaysManager.ts` (строки 39–160) — `P2` (Project Rules): Упорядочивание методов класса**
   - **Причина**: Публичные методы (`register`, `unregister`, `sync`, `clearRendered`) были не в алфавитном порядке.
   - **Изменение**: Отсортированы по стандарту `@dxtmisha/functional-basic`: `clearRendered`, `register`, `sync`, `unregister` (public); `isValidCoordinates`, `collectEntries` (protected).
   - **Результат проверки**: `npx eslint packages/constructor/src/constructors/Map` — 0 ошибок, 0 предупреждений.

---

## 3. Подробные замечания и баги (`P0`–`P3`)

Нерешённых `P0`, `P1` и `P2` замечаний не осталось.

- **`P3` (Опционально — `MapOverlaysManager.ts`, строки 71–125)**: `sync()` пересобирает все слои через `clearRendered()` и повторное добавление при любом изменении одного слоя. Для большинства карт с единицами–десятками слоёв это оптимально и просто, но при сценариях с частым обновлением одного слоя поверх сотен статических фигур в будущем можно рассмотреть дифф-синхронизацию по ключу `type:id`.
