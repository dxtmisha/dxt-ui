# Код-ревью: `MaskPattern`

## 1. Общее резюме и оценка качества

**Итоговая оценка: `98 / 100` — Грейд `A`**

Класс [`MaskPattern`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskPattern.ts#L35-L227) наследует `DesignLifecycleAbstract` и управляет построением шаблонов валидации (`list`) по группам маски и кэшированием DOM-валидаторов `FieldInputCheckInclude` (`item`). Отложенная инициализация через флаг `mounted` (`ref(false)` → `onMounted`) надёжно предотвращает создание DOM `<input>` во время SSR, словари защищены от prototype pollution через `Object.create(null)` и `Object.hasOwn`, а кэш `inputCache` очищает устаревшие группы и сбрасывается в `onUnmounted`. Дефектов уровня `P0`–`P2` не обнаружено; выявлены минорные замечания уровня `P3`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Архитектура и модульность | `A` | Чёткое разделение вычисления паттернов (`list`) и жизненного цикла кэша (`item`) |
| Зависимости и использования | `A` | Чистая интеграция с `MaskDate`, `MaskSpecial`, `MaskType`, `MaskValue` и `FieldInputCheckInclude` |
| Современность подходов | `A` | Vue 3 `computed`/`ref`, `Map`/`Set`, `Object.hasOwn`, `DesignLifecycleAbstract` |
| Дизайн класса | `A` | Корректный порядок членов: `protected` поля → конструктор → `computed`/`ref` → публичные → защищённые методы |
| Безопасность | `A` | `Object.create(null)` и `Object.hasOwn` в `getInput()` исключают prototype pollution |
| Доступность и ARIA | `N/A` | Головной класс подготовки правил валидации без рендеринга и ARIA |
| SSR и изоморфизм | `A` | `item` возвращает `{}` до `onMounted`, DOM не создаётся на сервере |
| Безопасность памяти | `A` | `inputCache` удаляет неактивные группы и полностью очищается в `onUnmounted` |
| Ошибки и граничные случаи | `A` | Безопасно переопределяет строковые, объектные и функциональные правила без мутации исходных шаблонов |
| Модульные тесты | `A` | 10/10 тестов проходят; есть мелкие пробелы в изоляции scope и проверке вытеснения кэша |
| Правила проекта | `A` | Двуязычный JSDoc, строгие типы возврата, ноль `any` и сокращений; мелкий nit по размещению типа `MaskPatternCacheEntry` |

## 2. Применённые немедленные исправления (P2 и не меняющие поведение P1)

Автоматические исправления не требуются (код изначально чист; аудит выполнен в режиме read-only).

## 3. Подробные замечания и ошибки (P0–P3)

Дефектов уровня `P0`, `P1` и `P2` в [`MaskPattern.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskPattern.ts) не обнаружено.

### `P3` — Вспомогательный тип `MaskPatternCacheEntry` объявлен в файле реализации

- **Файл и строки**: [`MaskPattern.ts:23-28`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskPattern.ts#L23-L28)
- **Суть**: Локальный тип `MaskPatternCacheEntry` объявлен непосредственно в `MaskPattern.ts`, хотя правило проекта (`packages/constructor/ai-memory.md`, п. 26) предписывает выносить вспомогательные типы конструктора в `basicTypes.ts`.
- **Почему важно**: Тип не экспортируется и используется только для внутреннего `inputCache`, поэтому влияния на публичный контракт нет, но перенос при необходимости выровняет структуру с остальными классами директории.

### `P3` — Небольшие пробелы в модульных тестах `MaskPattern.test.ts`

- **Файл и строки**: [`MaskPattern.test.ts:1-6`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskPattern.test.ts#L1-L6), [`MaskPattern.test.ts:245-253`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskPattern.test.ts#L245-L253)
- **Суть**:
  1. Отсутствует `import './testWarnings'` в начале файла.
  2. Не проверяется вытеснение неактивных записей из `inputCache` при удалении группы или снятии `props.check` в смонтированном состоянии ([`MaskPattern.ts:87-91`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskPattern.ts#L87-L91)), а также очистка реактивных эффектов через `effectScope().stop()`.
  3. В тесте изоляции экземпляров (`MaskPattern.test.ts:245-253`) монтируется только первый экземпляр; монтирование обоих с взаимной проверкой ключей надёжнее подтверждает независимость `inputCache`.
- **Почему важно**: Закрытие этих сценариев гарантирует отсутствие регрессий при удалении динамических групп.
