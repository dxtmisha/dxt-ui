# Dummy — визуальное тестирование

**21 ✅ / 2 ⚠️ / 0 ❌**. Повторный прогон 26.12.2026, macOS, Playwright, [демо D1](http://127.0.0.1:5176/component-dummy), [сценарии](test-cases.md). Использованы локальные сборки `@dxtmisha/constructor` и `@dxtmisha/d1`. iOS Simulator недоступен (`xcrun: error: unable to find utility "simctl"`). Скринридер не проверялся.

- Chromium 160.0.8195.19 (через бинарник Puppeteer)
- Firefox (Playwright `firefox-1589`)
- WebKit (Playwright `webkit-2413`)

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
| TC-BND-003 | Размер x | ✅ | `min-height: 16px`, высота `40px` по контенту, текст внутри блока (`diff = -11 / -10.5 / -10.63 px` в Chromium / Firefox / WebKit) | [chromium](screenshots/sizes-chromium-retest.png) · [firefox](screenshots/sizes-firefox-retest.png) · [webkit](screenshots/sizes-webkit-retest.png) |
| TC-BND-004 | Узкий блок | ✅ | `min-height: 48px`, высота `88px` по контенту, перенос внутри фона (`diff = -11 / -10.5 / -10.63 px`) | [chromium](screenshots/boundary-chromium-retest.png) · [firefox](screenshots/boundary-firefox-retest.png) · [webkit](screenshots/boundary-webkit-retest.png) |

## RSP

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-RSP-001 | Ширина | ✅ | 0 px на всех ширинах (`320px`: `overflow = 0`) | — |
| TC-RSP-002 | Длинный текст | ✅ | При 320 px блок `md` расширяется до `136px`, текст полностью внутри (`diff = -11 / -10.5 / -10.63 px`) | [chromium](screenshots/mobile-320-chromium-retest.png) · [firefox](screenshots/mobile-320-firefox-retest.png) · [webkit](screenshots/mobile-320-webkit-retest.png) |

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
| TC-LOG-003 | Перезагрузка | ⚠️ | В повторном прогоне `document.compatMode = "CSS1Compat"` и 0 ошибок консоли во всех трёх движках; раннее замечание Firefox Quirks Mode не воспроизводится | — |

## Анализ и открытые дефекты

Открытых дефектов `❌` нет (все 3 ранее падавших сценария `TC-BND-003`, `TC-BND-004`, `TC-RSP-002` закрыты). В [packages/d1/src/components/Ui/Dummy/properties.json](../../../d1/src/components/Ui/Dummy/properties.json) для всех 10 размеров (`x..5xl`) свойство `height` заменено на `min-height`, `styleToken.scss` перегенерирован через `npm run ui -- --name dummy`, в [DemoDummyPage.vue](../../../demo/src/pages/components/DemoDummyPage.vue) для `DemoFlex` добавлено `align="start"`. Проверено в Chromium 160, Firefox и WebKit: 0 ошибок консоли, `axe-core` = 0 нарушений, текст полностью внутри фона (`diff` ≤ `-10.5px`). [Ревью конструктора](code_review_Dummy_entity.md).
