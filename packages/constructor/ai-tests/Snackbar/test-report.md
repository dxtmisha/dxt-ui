# Snackbar — браузерная проверка

## 1. Итог

**Полный регресс 25 декабря 2026, 00:41–00:42 UTC+7.** На рабочей версии 81764b227 с исправлениями очереди и паузы повторно выполнены все 11 сценариев в Chrome 159.0.8154.113, Firefox 162.0.1 и WebKit 27.2. Все 33 сочетания прошли. Основное окно 1440 × 900, масштаб 1, macOS 27.2. Firefox сообщил о Quirks Mode страницы демо. Исключений приложения не зафиксировано. [Типы](screenshots/regression-0041/chromium-types.png) · [RTL](screenshots/regression-0041/chromium-dark-rtl.png) · [320 px](screenshots/regression-0041/webkit-sticky-320.png) · [ARIA](screenshots/regression-0041/firefox-aria.png)

TC-INT-002 прошёл во всех трёх движках при наведении сразу после появления. Через 1800 мс уведомление оставалось на экране, после ухода указателя исчезало. TC-INT-003 повторён в трёх фазах. При быстром закрытии пришёл только hide, после show пришёл один hide с тем же ключом. При закрытии во время входа прошло 133 мс в Chrome, 142 мс в Firefox и 143 мс в WebKit из 150 мс анимации. [Chrome](screenshots/regression-0041/TC-INT-003-chromium-after-show.json) · [Firefox](screenshots/regression-0041/TC-INT-003-firefox-after-show.json) · [WebKit](screenshots/regression-0041/TC-INT-003-webkit-after-show.json)

На iPhone 18 Pro с iOS 27.2 XCTest повторно подтвердил показ, закрытие кнопкой Close и показ Persistent Notice. Очистка через Clear All проверена в предыдущем прогоне. Ниже сохранена история проверок.

25 декабря 2026, 00:04–00:06 UTC+7 · macOS 27.2.1 · 81764b227. Локальный Vite, http://127.0.0.1:5197/component-snackbar, packages/demo/src/pages/components/DemoSnackbarPage.vue → packages/d1/src/components/Ui/Snackbar/D1Snackbar.vue → packages/constructor/src/constructors/Snackbar/SnackbarDesign.tsx. Локальные данные, английский интерфейс, без входа. Playwright, Chrome 159.0.8154.113, Firefox 162.0.1, WebKit 27.2. Основной экран 1440×900, масштаб 1. Дополнительно проверены светлая и тёмная темы, LTR и RTL.

11 сценариев, 8 ✅, 3 ⚠️, 0 ❌. Повторная проверка после сборки обоих пакетов. [Регрессии Playwright](layout.test.mjs) прошли во всех трёх движках. В каждом движке выполнены 11 сценариев с указанными ограничениями. Первичный запуск Chrome и Firefox превысил лимит загрузки 3,5 с. При повторе использован предел 25 с и ожидание кнопки Push Default. Снимки — текущие наблюдения без утверждённого эталона.

## 2. Матрица

| ID | Сценарий | Статус | Наблюдение | Доказательство |
| --- | --- | --- | --- | --- |
| TC-VIS-001 | Типы и темы | ✅ | Пять сообщений, высота 68–124 px. Проверены цвета и содержимое при переключении темы и направления. | [Светлая](screenshots/retest/chromium-types.png) · [RTL](screenshots/retest/chromium-dark-rtl.png) |
| TC-VIS-002 | Расположение и вход | ✅ | В трёх движках top/left даёт (16, 8), вход по Y от −64 px. Ширина block 1408 px. | [Chrome](screenshots/retest/chromium-placement.png) · [Firefox](screenshots/retest/firefox-placement.png) · [WebKit](screenshots/retest/webkit-placement.png) |
| TC-VIS-003 | Приоритет и компоненты | ✅ | Два приоритетных сообщения после разделителя. HTML отображён, Close удалил пользовательский элемент. | [Снимок](screenshots/retest/webkit-priority.png) |
| TC-INT-001 | Очередь | ✅ | Повтор Alpha сохранил одну запись. После удаления остался Beta, после очистки 0. | — |
| TC-INT-002 | Пауза | ✅ | Chrome, Firefox и WebKit. В каждом браузере два ранних наведения и одно после входа. Во всех девяти проверках сообщение осталось через 1800 мс и исчезло после ухода указателя. | [Chrome](screenshots/TC-INT-002-chromium-early.png) · [Firefox](screenshots/TC-INT-002-firefox-early.png) · [WebKit](screenshots/TC-INT-002-webkit-early.png) |
| TC-INT-003 | События | ✅ | Chrome, Firefox и WebKit. До первого show получен только hide. После show, в том числе во время входа, получены show → hide с одинаковым ID. | [Журнал](#tc-int-003) |
| TC-BND-001 | Содержимое | ✅ | Спецсимволы в ID не помешали удалению. Unicode и нули видны. В строках XSS нет внедрённых img или script. | [Снимок](screenshots/retest/chromium-boundary.png) |
| TC-BND-002 | Лимиты | ✅ | При 1440 px для 1/2/4/6/8 видны 1/2/4/5/5. На 767, 768 и 769 px те же результаты во всех трёх движках. | [Повтор](screenshots/retest/chromium-batch.png) |
| TC-RSP-001 | Размеры и касания | ✅ | Ширины 320, 375, 768, 1024, 1440, 1920. На 320 px ширина сообщения 296 px, на 375 px — 351 px. Касание в Chrome закрыло сообщение. В Mobile Safari на iPhone 18 Pro с iOS 27.2 проверены показ, закрытие и очистка. | [320](screenshots/retest/chromium-sticky-320.png) · [iOS](screenshots/iphone-sticky.png) |
| TC-A11Y-001 | ARIA | ✅ | status/polite, alert/assertive, log/polite, atomic=true. Имя области обновилось. Кнопка 32×32 px закрывает по Enter. | [Снимок](screenshots/retest/firefox-aria.png) |
| TC-LOG-001 | Размонтирование | ✅ | После повторного монтажа 0 элементов. Исключений страницы не обнаружено. | — |

**25 декабря 2026, 00:19–00:20 UTC+7.** После проверки iOS общий итог — 9 ✅, 2 ⚠️, 0 ❌. В Xcode Simulator на iPhone 18 Pro (iOS 27.2, портретная ориентация, 1206 × 2622 пикселей) XCTest через XCUIAutomation выполнил касания в Mobile Safari на /component-snackbar. Первый запуск остановился до теста из-за двойной инициализации XCTest. После устранения повторной загрузки тестового модуля оба запуска прошли без ошибок.

В первом запуске Push Default показал Default Notification. Касание Close (32 × 32 точки) убрало сообщение. Push Sticky (No Close) показал Persistent Notice, а Clear All очистил очередь. XCTest проверил появление и исчезновение текста с таймаутом 2 с на каждом шаге. Во втором запуске повторены показ, закрытие и открытие постоянного сообщения для снимка. [После очистки](screenshots/iphone-end.png) · [Повторный показ](screenshots/iphone-sticky.png)

### TC-INT-002

25 декабря 2026, Chrome, Playwright. Нажать Fast Delay (1200ms), сразу после появления элемента переместить указатель в (1200, 855), удерживать 1800 мс. Ожидается сохранение сообщения до ухода указателя. Фактически сообщение исчезло. При входе горизонтальные границы изменились с 1040–1488 до 976–1424 px, указатель оставался внутри, mouseleave отсутствовал.

В двух повторах с регистрацией таймеров mouseenter пришёл на 60 и 50 мс, таймер на 1456 мс запущен на 193 и 184 мс. Скрытие началось на 1676 и 1667 мс. В контрольном прогоне таймер запущен на 181 мс, mouseenter на 215 мс, сообщение сохранилось. В SnackbarData.ts:227–228 pause обрабатывает только существующие таймеры. При нулевой прозрачности initDisplay (строки 439–455) откладывает создание таймера на 128 мс и не учитывает уже полученный mouseenter. Для исправления нужно учитывать состояние наведения при запуске нового таймера и проверять возобновление после mouseleave.

До исправления — 8 ✅, 2 ⚠️, 1 ❌. Сбой раннего наведения воспроизведён в Chrome 3 раза из 3.

**Исправлено 25 декабря 2026, 00:30–00:31 UTC+7.** SnackbarData сохраняет состояние паузы и передаёт его в ResumableTimer при создании. При опустошении очереди и размонтировании состояние сбрасывается. Две регрессии Vitest проверяют удержание указателя и уход до первого показа. Все 44 теста прошли.

В повторном тесте Playwright на 1440 × 900 первое раннее наведение произошло до animationend во всех движках. В Chrome 159.0.8154.113 это 125 и 292 мс, в Firefox 162.0.1 — 93 и 229 мс, в WebKit 27.2 — 106 и 258 мс. Повторное раннее наведение и контроль после анимации также прошли. Итог — 9 ✅, 2 ⚠️, 0 ❌.

### TC-INT-003

25 декабря 2026, 00:37–00:38 UTC+7. Playwright, 1440 × 900, Chrome 159.0.8154.113, Firefox 162.0.1, WebKit 27.2. Нажал Push Tracked Toast и Remove Last. Записал события из консоли демо, состояние анимации при нажатии и итоговый Event Payload. Во всех 10 прогонах уведомление удалено, hide пришёл один раз, задержка 8000 мс.

| Браузер | До первого show | После show во время входа | После входа |
| --- | --- | --- | --- |
| Chrome | [hide, 0 мс](screenshots/TC-INT-003-chromium-early.json) | [show → hide, 133 мс](screenshots/TC-INT-003-chromium-after-show.json) | [show → hide](screenshots/TC-INT-003-chromium-normal.json) |
| Firefox | [hide, 42 мс](screenshots/TC-INT-003-firefox-early.json) | [show → hide, 142 мс](screenshots/TC-INT-003-firefox-after-show.json) | [show → hide](screenshots/TC-INT-003-firefox-normal.json) |
| WebKit | [hide, 0 мс](screenshots/TC-INT-003-webkit-rapid.json) | [show → hide, 133 мс](screenshots/TC-INT-003-webkit-after-show.json) | [show → hide](screenshots/TC-INT-003-webkit-normal.json) |

Время в таблице — позиция в анимации длительностью 150 мс при нажатии Remove Last. В WebKit при первом раннем нажатии на 44-й мс уже пришёл show, поэтому получена [пара show → hide](screenshots/TC-INT-003-webkit-early.json). При повторе с интервалом 11 мс между нажатиями получен только hide. В каждой паре совпали ID. [Состояние после закрытия](screenshots/TC-INT-003-chromium-after-show.png).

Итог по 11 сценариям — 11 ✅, 0 ⚠️, 0 ❌.

## 3. Инженерная проверка

Chrome записал 42 кадра, WebKit 40, Firefox 75. Начальная матрица translateY(-64px), opacity 0. При выходе прозрачность снижалась, элемент удалён. При reduced motion длительность анимации оставалась 0,15 с. [Кадры Chrome](screenshots/retest/chromium-frames.json) · [Кадры WebKit](screenshots/retest/webkit-frames.json).

В первом прогоне демо было предупреждение Vue о valueInvalid и ошибки загрузки Roboto. При повторе Firefox сообщил о Quirks Mode. Привязка этих сообщений к Snackbar не установлена. Не проверены все сочетания модификаторов, VoiceOver, контраст, масштаб 200%, forced colors и прерывания на каждой фазе. Сценарии с вводом и серверными запросами отсутствуют.

## 4. История дефектов и повторная проверка

24 декабря 2026 — 7 успешных, 2 частичных и 2 проваленных сценария. Оба дефекта D1 закрыты 25 декабря. Исходные снимки сохранены. Эмуляция касания Chrome относятся к первому прогону.

**TC-VIS-002 · P1.** Выбрать vertical: top, horizontal: left, origin: topToBottom, нажать Push Placement Toast. В Chrome при 1440×900 классы корректны, координаты после входа (976, 824) вместо верхнего левого угла. В packages/d1/src/components/Ui/Snackbar/styleToken.scss:120–160 медиаправила задают выравнивание и направление поверх явных настроек. Повторить с block и на обеих сторонах 768 px. Явные настройки должны определять положение и движение.

**TC-BND-002 · P1.** В Chrome при 767 px выбрать limit: 4 и Push 5 Toasts. Высоты [88, 0, 0, 0, 0]. При 768 px [68, 68, 68, 68, 0]. Медиаправило D1 скрывает div начиная со второго. Проверить приоритет явного лимита относительно адаптивного значения по умолчанию. Повторить TC-BND-002 и TC-RSP-001 на 767, 768, 769 px.

Исправлена и проверена [коллизия идентификаторов](../code_review_SnackbarData.ts.md) на уровне класса.
