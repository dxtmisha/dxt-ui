# Код-ревью: `ImageCropInclude.ts`

**Файл:** [ImageCropInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCropInclude.ts)
**Связанная сущность:** [code_review_ImageCrop_entity.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ImageCrop/code_review_ImageCrop_entity.md)

---

## 1. Executive Summary & Quality Score

- **Оценка качества:** **Grade A — 100 / 100** (`initial 95 / 100 -> post-fix 100 / 100`; `0 P0`, `0 P1`, `0` открытых `P2`, `0` открытых `P3`; применены `2 P2`-фикса)
- **Гейт ревью:** **Fast Track**
- **Зависимости runtime внутри пакета:** `ComponentIncludeAbstract`

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Минималистичный адаптер `ComponentIncludeAbstract`, соответствует контракту `CropAreaInclude`/`ProgressInclude` |
| Dependencies & Usages | 10/10 | Используется в `InputFileItem` и `InputImage`; типизация `extra` и `imageCropAttrs` расширена до `ImageCropProps` |
| Modernity vs Legacy | 10/10 | Нет устаревших конструкций или обходных решений |
| Component / Class / Hook Design | 10/10 | Поля `protected override readonly` отсортированы по алфавиту (`hasInitElement`, `name`, `propsAttrsName`) |
| Security | 10/10 | Нет небезопасной обработки данных |
| Accessibility & ARIA | N/A | Пробрасывает привязки в `ImageCrop` |
| SSR & Isomorphism | 10/10 | Нет обращений к браузерным глобалям |
| Memory Safety | 10/10 | `hasInitElement = false`, нет лишних ref-ссылок или слушателей |
| Bugs & Edge Cases | 10/10 | Корректно сохраняет falsy-значения (`''`, `false`, `[0, 0, 0, 0]`) и возвращает `[]` без реестра компонентов |
| Unit Tests | 10/10 | `2` теста в `ImageCropInclude.test.ts` |
| Project Rules | 10/10 | Ноль `any`, ноль сокращений, двуязычный TSDoc EN/RU |

---

## 2. Applied Immediate Fixes

### `P2` — Выравнивание второго дженерика `ComponentIncludeAbstract` на `ImageCropProps`
- **Файл:** [ImageCropInclude.ts:5, 15](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCropInclude.ts#L15)
- **Категория:** TypeScript Typing / Consistency
- **Причина:** В отличие от `CropAreaInclude`, `ImageInclude` и `ProgressInclude`, класс использовал `ImageCropPropsBasic` вместо полного `ImageCropProps`, из-за чего токен-свойства `disabled` и `readonly` не типизировались напрямую на `extra` и `imageCropAttrs`.
- **Изменение:**
```diff
-import type { ImageCropPropsBasic } from './props'
+import type { ImageCropProps } from './props'
...
 export class ImageCropInclude extends ComponentIncludeAbstract<
   ImageCropPropsInclude,
-  ImageCropPropsBasic,
+  ImageCropProps,
   ImageCropExpose,
   ImageCropSlots
 > {
```
- **Верификация:** `ImageCropInclude.test.ts` проверяет строгую привязку `disabled`, `readonly`, `alt` и `value`; `npx eslint --fix` (`0`).

### `P2` — Алфавитная сортировка полей `protected override readonly`
- **Файл:** [ImageCropInclude.ts:19-24](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCropInclude.ts#L19-L24)
- **Категория:** Project Rules / Member Ordering
- **Причина:** Поле `hasInitElement` стояло после `name` и `propsAttrsName`.
- **Изменение:**
```diff
-  /** Component sub-name / Дополнительное имя компонента */
-  protected override readonly name = 'imageCrop'
-  /** Property name containing raw attributes / Имя свойства, содержащего сырые атрибуты */
-  protected override readonly propsAttrsName = 'imageCropAttrs'
   /** Determines whether to initialize the element reference during binding / Определяет, нужно ли инициализировать ссылку на элемент при привязке */
   protected override readonly hasInitElement: boolean = false
+  /** Component sub-name / Дополнительное имя компонента */
+  protected override readonly name = 'imageCrop'
+  /** Property name containing raw attributes / Имя свойства, содержащего сырые атрибуты */
+  protected override readonly propsAttrsName = 'imageCropAttrs'
```
- **Верификация:** `npx vitest run src/constructors/ImageCrop` (`26/26`), `npx eslint --fix` (`0`).

---

## 3. Detailed Findings & Bugs

- ✅ **Исправлено (`P2`):** `ImageCropInclude.ts:5, 15` — дженерик `ImageCropPropsBasic` заменён на `ImageCropProps`.
- ✅ **Исправлено (`P2`):** `ImageCropInclude.ts:19-24` — поля отсортированы по алфавиту.
