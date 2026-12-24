# Код-ревью: SelectableAreaClassesData

## 1. Итог
**Оценка: A — 88 → 100/100**. Файл: [SelectableAreaClassesData](../../src/constructors/SelectableArea/SelectableAreaClassesData.ts).

| Категория | Оценка |
| --- | --- |
| Архитектура, зависимости, современность, дизайн класса | A |
| Безопасность, SSR, память | A |
| Доступность, ошибки и граничные случаи | A |
| Unit-тесты, правила проекта | A |

## 2. Исправления на месте
`SelectableAreaClassesData.ts` (`getPoint`), `SelectableAreaEvents.ts` (`onMousedown`, `flushMove`) · P1 без изменения логики · координаты.
Рамка не учитывала прокрутку и рамку обёртки: при `scrollTop = 30` она рисовалась на 30px выше указателя и выбирала не те элементы.

```diff
-x: client.x - wrapperRectangle.left
-y: client.y - wrapperRectangle.top
+x: client.x - rectangle.left - element.clientLeft + element.scrollLeft
+y: client.y - rectangle.top - element.clientTop + element.scrollTop
```
Проверка: unit-тест `Pointer coordinates`, Chrome-стенд на исходниках.

## 3. Находки
### P1 (исправлено): смещение рамки в прокручиваемой обёртке
Трасса: `scrollTop = 30` → указатель y 341→351 → квадрат на y 311..321 вместо 341..351.
