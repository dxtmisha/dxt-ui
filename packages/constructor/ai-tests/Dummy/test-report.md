# Dummy — визуальное тестирование

**18 ✅ / 2 ⚠️ / 3 ❌**. Проверены 23 сценария в трёх движках. 24.12.2026, macOS, Playwright, [демо D1](http://127.0.0.1:5175/component-dummy), [сценарии](test-cases.md). Использованы исходники конструктора через Vite и локальная сборка стилей D1. iOS Simulator недоступен. Скринридер не проверялся.

- Chrome 160.0.8195.19 · [Замеры](chromium.json) · [Касание и границы текста](chromium-touch.json)
- Firefox 153.0 · [Замеры](firefox.json) · [Касание и границы текста](firefox-touch.json)
- WebKit 26.5 · [Замеры](webkit.json) · [Касание и границы текста](webkit-touch.json)

## VIS

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-VIS-001 | Пустой блок и слот | ✅ | Три варианта, md по умолчанию | [chromium](screenshots/basic-chromium.png) · [firefox](screenshots/basic-firefox.png) · [webkit](screenshots/basic-webkit.png) |
| TC-VIS-002 | Размеры | ✅ | 16, 32, 48, 96, 144, 192, 240, 288, 336, 384 px | [chromium](screenshots/sizes-chromium.png) · [firefox](screenshots/sizes-firefox.png) · [webkit](screenshots/sizes-webkit.png) |
| TC-VIS-003 | Палитры | ✅ | 24 разных цвета, прозрачность 8% | [chromium](screenshots/palettes-chromium.png) · [firefox](screenshots/palettes-firefox.png) · [webkit](screenshots/palettes-webkit.png) |
| TC-VIS-004 | Тема и RTL | ✅ | Красный меняется с RGB(153,27,27) на RGB(254,202,202), направление rtl | [chromium](screenshots/rtl-chromium.png) · [firefox](screenshots/rtl-firefox.png) · [webkit](screenshots/rtl-webkit.png) |

## INT

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-INT-001 | Размер | ✅ | Все размеры, возврат к md | — |
| TC-INT-002 | Палитра | ✅ | Все палитры, возврат к blue | — |
| TC-INT-003 | Слот | ✅ | Пустой блок, затем md/blue | — |
| TC-INT-004 | Клик | ✅ | click с source demo-dummy-interactive | — |
| TC-INT-005 | Ссылка | ✅ | DIV с md и blue | — |
| TC-INT-006 | Касание | ✅ | lg/blue → lg/indigo → пусто → lg/indigo, клик получен | — |

## BND

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-BND-001 | Пустые значения | ✅ | Первые два пусты, 0 и A видны | — |
| TC-BND-002 | Unicode и HTML | ✅ | Символы сохранены, img 0 | [chromium](screenshots/boundary-chromium.png) · [firefox](screenshots/boundary-firefox.png) · [webkit](screenshots/boundary-webkit.png) |
| TC-BND-003 | Размер x | ❌ | Текст ниже блока на 13–13,5 px | [chromium](screenshots/sizes-chromium.png) · [firefox](screenshots/sizes-firefox.png) · [webkit](screenshots/sizes-webkit.png) |
| TC-BND-004 | Узкий блок | ❌ | Текст ниже блока на 29–29,5 px | [chromium](screenshots/touch-1-chromium.png) · [firefox](screenshots/touch-1-firefox.png) · [webkit](screenshots/touch-1-webkit.png) |

## RSP

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-RSP-001 | Ширина | ✅ | 0 px на всех ширинах | — |
| TC-RSP-002 | Длинный текст | ❌ | При 320 px текст ниже блока на 29–29,5 px. При 812 px помещается | [chromium](screenshots/mobile-chromium.png) · [firefox](screenshots/mobile-firefox.png) · [webkit](screenshots/mobile-webkit.png) |

## A11Y

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-A11Y-001 | Семантика | ✅ | Регион найден, axe без нарушений на корнях | — |
| TC-A11Y-002 | Клавиатура | ⚠️ | Оба события получены. Chrome и Firefox переводят фокус на Toggle Mount, WebKit на body. Обратный переход работает | — |
| TC-A11Y-003 | Увеличение | ✅ | 0 px, вертикальное переполнение sm сохраняется | [chromium](screenshots/touch-4-chromium.png) · [firefox](screenshots/touch-4-firefox.png) · [webkit](screenshots/touch-4-webkit.png) |
| TC-A11Y-004 | Системные настройки | ✅ | Переходы 0 с, текст сохранён | — |

## LOG

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-LOG-001 | SSR | ✅ | 49/49 совпали | — |
| TC-LOG-002 | Монтаж | ✅ | 0 → 1 | — |
| TC-LOG-003 | Перезагрузка | ⚠️ | 49 блоков, Firefox сообщает Quirks Mode демо | — |

## Анализ и открытые дефекты

TC-BND-003, TC-BND-004 и TC-RSP-002 воспроизведены в каждом движке при DPR 1 и 2. В D1 styleToken.scss задана фиксированная высота с внутренними отступами. При переносе текста высота не увеличивается. Измерена разница между нижними границами Range и DOMRect. Перекрытия соседних Dummy в проверенных конфигурациях не обнаружены. Для сохранения размеров пустых заглушек и размещения текста внутри фона можно проверить минимальную высоту вместо фиксированной. При повторной проверке сравнить все размеры, перенос и увеличение текста. [Ревью конструктора](code_review_Dummy_entity.md).
