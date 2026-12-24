# MotionSticky — визуальное и функциональное тестирование

**20 ✅ / 4 ⚠️ / 0 ❌**. Выполнены 72 из 72 сочетаний сценария и движка. Итог считается по сценариям. Все три P1 закрыты после двух повторных прогонов в каждом движке.

24.12.2026, 16:44 ICT (UTC+7), macOS 27.2.1, ревизия 8d3d7d7bd с локальными исправлениями. [Демо D1](http://127.0.0.1:5175/component-motion-sticky), [исходники](../../src/constructors/MotionSticky), [сценарии](test-cases.md). Playwright подменял импорт собранного MotionSticky исходным модулем Vite. Стили D1 из локальной сборки. Основной прогон 1280×800, DPR 1, en-GB. Дополнительный прогон с касанием, DPR 2. Снимки отражают текущее состояние. Сравнение проведено по геометрии и стилям.

| Браузер | Основной прогон | Границы | Повтор и кадры |
| --- | --- | --- | --- |
| Chrome 160.0.8195.19 | [Данные](recheck/chromium.json) | [Смещения](recheck/chromium-offsets.json) | [Касание](recheck/chromium-touch.json) |
| Firefox 153.0 | [Данные](recheck/firefox.json) | [Смещения](recheck/firefox-offsets.json) | [Касание](recheck/firefox-touch.json) |
| WebKit 26.5 | [Данные](recheck/webkit.json) | [Смещения](recheck/webkit-offsets.json) | [Касание](recheck/webkit-touch.json) |

Нативный iOS Simulator недоступен. Проверки экранным диктором и системным повышенным контрастом не проводились.

## VIS

| ID | Сценарий | Статус | Наблюдение во всех движках, если не указано иное | Снимки |
| --- | --- | --- | --- | --- |
| TC-VIS-001 | Верхняя граница | ✅ | 40 → 0 → 40 px, класс --stuck снят при возврате | [chromium](recheck/screenshots/top-chromium.png) · [firefox](recheck/screenshots/top-firefox.png) · [webkit](recheck/screenshots/top-webkit.png) |
| TC-VIS-002 | Нижняя граница | ✅ | 0 → 40 → 0 px, sticky → none → sticky | [chromium](recheck/screenshots/bottom-chromium.png) · [firefox](recheck/screenshots/bottom-firefox.png) · [webkit](recheck/screenshots/bottom-webkit.png) |
| TC-VIS-003 | Тема и направление | ✅ | Закрепление сохранилось | [chromium](recheck/screenshots/rtl-chromium.png) · [firefox](recheck/screenshots/rtl-firefox.png) · [webkit](recheck/screenshots/rtl-webkit.png) |

## INT

| ID | Сценарий | Статус | Наблюдение во всех движках, если не указано иное | Снимки |
| --- | --- | --- | --- | --- |
| TC-INT-001 | Колесо и разворот | ✅ | Предел 79 px. В 18/26/24 кадрах высота 41 px, при sticky верхний отступ 0 | — |
| TC-INT-002 | Контейнеры | ✅ | Оба переходят в sticky/active и возвращаются в none/zero | — |
| TC-INT-003 | Окно | ✅ | В обоих режимах верхний отступ 0 при закреплении, после сброса none/zero | — |
| TC-INT-004 | Классы | ✅ | При перемонтировании --stuck, --accent, --stuck и --ring, затем без модификаторов | — |
| TC-INT-005 | Теги | ✅ | Все три тега при top 0 и sticky | — |
| TC-INT-006 | Слот | ✅ | 1 клик, Sticky → Resting, счётчик 1 | — |
| TC-INT-007 | Отключение CSS | ✅ | static, top 40 px, none/zero без --stuck. Повторное включение возвращает sticky/active | [Снимок](recheck/screenshots/static-chromium.png) |

## BND

| ID | Сценарий | Статус | Наблюдение во всех движках, если не указано иное | Снимки |
| --- | --- | --- | --- | --- |
| TC-BND-001 | Порог | ✅ | none, none, sticky, sticky, none, none | — |
| TC-BND-002 | Смещения CSS | ✅ | Все восемь комбинаций top и bottom с 12.5, −8, 16 и 0 px дают sticky и --stuck. При auto получено none | [chromium](recheck/screenshots/top-12.5px-chromium.png) · [firefox](recheck/screenshots/top-12.5px-firefox.png) · [webkit](recheck/screenshots/top-12.5px-webkit.png) |
| TC-BND-003 | Содержимое | ✅ | 0 и −12.5 видны. При scrollTop 100 первые три закреплены, следующие два ещё ниже края. short остаётся на 0 | — |
| TC-BND-004 | Длинный текст | ✅ | Строка видима, элементов img 0, переполнение 0 px | — |

## RSP

| ID | Сценарий | Статус | Наблюдение во всех движках, если не указано иное | Снимки |
| --- | --- | --- | --- | --- |
| TC-RSP-001 | Перенос | ✅ | На всех ширинах 0 px переполнения, top 0 | [chromium](recheck/screenshots/narrow-chromium.png) · [firefox](recheck/screenshots/narrow-firefox.png) · [webkit](recheck/screenshots/narrow-webkit.png) |
| TC-RSP-002 | Изменение ширины | ✅ | При top 9 px и scrollTop 79 уже none. При возврате к 1280 px снова sticky. При ширине контейнера 212 px и фиксированной прокрутке top 33 px, none. После восстановления top 0, sticky | [Снимок](recheck/screenshots/resize-chromium.png) |
| TC-RSP-003 | Касание | ✅ | 0 px sticky → 40 px none, DPR 2 | [chromium](recheck/screenshots/touch-basic-scroll-down-chromium.png) · [firefox](recheck/screenshots/touch-basic-scroll-down-firefox.png) · [webkit](recheck/screenshots/touch-basic-scroll-down-webkit.png) |

## A11Y

| ID | Сценарий | Статус | Наблюдение во всех движках, если не указано иное | Снимки |
| --- | --- | --- | --- | --- |
| TC-A11Y-001 | Клавиатура | ⚠️ | Два действия и прокрутка 95 px. Chrome и Firefox переводят фокус на кнопку и обратно. WebKit пропускает кнопку, обратный переход ведёт в область прокрутки | [chromium](recheck/screenshots/a11y-chromium.png) · [firefox](recheck/screenshots/a11y-firefox.png) · [webkit](recheck/screenshots/a11y-webkit.png) |
| TC-A11Y-002 | Семантика | ⚠️ | Демо задаёт вложенный role="banner", одно нарушение landmark-banner-is-top-level | — |
| TC-A11Y-003 | Увеличение текста | ✅ | Высота заголовка 201 px, переполнение 0 px. Проверено увеличение шрифта | — |
| TC-A11Y-004 | Уменьшение движения | ⚠️ | В демо переходы цвета и тени остаются 0.2 с. В SCSS конструктора только position: sticky | — |

## LOG

| ID | Сценарий | Статус | Наблюдение во всех движках, если не указано иное | Снимки |
| --- | --- | --- | --- | --- |
| TC-LOG-001 | События | ✅ | Счётчик 1, 2, 2, 3, 4, 5. Значения false, true, false, true, false | — |
| TC-LOG-002 | Жизненный цикл | ✅ | sticky → 0 узлов → none → sticky | — |
| TC-LOG-003 | SSR и консоль | ⚠️ | 21 корень в обоих состояниях. Ошибок гидратации нет. Firefox сообщает Quirks Mode на странице демо | — |

## Анализ

При изменении только ширины контейнера Firefox сдвинул scrollTop с 79 до 151 px, сохранив закрепление. Chrome и WebKit сохранили 79 px. При повторе с overflow-anchor: none все три движка сохранили 79 px и перешли в none при top 33 px. После возврата исходной ширины снова sticky. [Chrome](recheck/chromium-container.json) · [Firefox](recheck/firefox-container.json) · [WebKit](recheck/webkit-container.json) · [Снимок](recheck/screenshots/container-fixed-firefox.png).

[Предыдущий прогон в 16:40](regression/chromium-offsets.json).

При обычной прокрутке положение и класс меняются согласованно. В файлах touch.json кадры содержат время, scrollTop, верхнее смещение, высоту, статус, transform, opacity и цвет фона. На узкой ширине текст переносится, при изменении высоты контейнера меняется доступный диапазон прокрутки. Вложенный banner и переходы при reduce относятся к демо. Причина отличий Tab в WebKit не установлена.

## Закрытые дефекты на 24.12.2026

Первый прогон в 16:34 ICT дал 17 успешных проверок, 4 замечания и 3 ошибки. [Исходные замеры](chromium-offsets.json) и [повтор до исправления](chromium-touch.json). После исправления все три сценария прошли. Снимки при изменении размеров и static сделаны во время перехода цвета в демо.

- **TC-BND-002, P1.** При совпадении границы с дробным смещением либо отрицательным top теряется активный класс. [Пример −8 px](screenshots/top--8px-chromium.png). Сохранены знак и дробная часть в MotionStickyElement.ts:115–120 и добавлено сравнение с допуском в MotionStickyScroll.ts:110–124. Прошли TC-BND-002, TC-BND-001 и обе проверки VIS границ.
- **TC-RSP-002, P1.** При изменении ширины без scroll класс остаётся активным. MotionStickyScroll.ts:49–94 реагирует на смену узлов и прокрутку. Добавлен пересчёт при изменении размеров. Прошли TC-RSP-001–003 и TC-LOG-002.
- **TC-INT-007, P1.** При static даже прокрутка до нуля не очищает состояние. MotionStickyScroll.ts:102–127 пропускает обновление. Добавлен сброс при отсутствии sticky. Прошли TC-INT-007 и TC-LOG-001.

[Ревью с трассировками](code_review_MotionSticky_entity.md).
