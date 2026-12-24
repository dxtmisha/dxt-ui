# Код-ревью: `ImagePdf.ts`

- **Файл**: [ImagePdf.ts](../../src/constructors/Image/ImagePdf.ts)
- **Сущность**: `Image` (проверка и адрес PDF)
- **Зависимости**: `isFile`, `isString`, `strSplit` (`@dxtmisha/functional`), `ImageFile` (`./ImageFile`)

## 1. Итог и оценка качества

- **Оценка**: **`A (100/100)`**
- **Вердикт**: Дефектов не найдено, изменения не потребовались.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Статические утилиты. |
| Dependencies & Usages | A | Импорты перечислены в шапке, циклов времени выполнения не найдено. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | Параметры просмотрщика добавляются в фрагмент адреса. |
| Security | A | Разрешены только `http(s)` и файлы `application/pdf`. |
| Accessibility & ARIA | N/A | Разметку и ARIA не формирует. |
| SSR & Isomorphism | A | `URL` и `URLSearchParams` доступны на сервере. |
| Memory Safety | A | Ресурсов не удерживает. |
| Bugs & Edge Cases | A | Имеющийся фрагмент адреса сохраняется. |
| Unit Tests | A | `ImagePdf.test.ts`: 48/48. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

## 2. Применённые исправления

Автоматические исправления не требовались (код изначально чистый).

## 3. Подробные находки (`P0`–`P3`)

Открытых находок нет.
