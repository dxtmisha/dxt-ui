# Snackbar

Открыть /component-snackbar в новом контексте. Локальные данные, без авторизации. После каждого сценария очистить очередь или перезагрузить страницу. Проверить Chrome, Firefox и WebKit. Сохранить снимки, размеры, события и ошибки. Сценарии ввода текста и сетевых запросов к API неприменимы.

| ID | Приоритет | Действия и критерии |
| --- | --- | --- |
| TC-VIS-001 | P1 | Push Default, Success, Error, Palette & Button, With Actions. Проверить текст, значки, кнопки и цвета. Сменить тему и направление при открытом сообщении. |
| TC-VIS-002 | P1 | Push Placement Toast при разных vertical, horizontal, origin. Проверить сторону, положение и направление движения по кадрам. |
| TC-VIS-003 | P1 | Push Regular Item, High Priority дважды, HTML Content и Custom Component. Проверить порядок, разделитель, разметку и закрытие через Close. |
| TC-INT-001 | P1 | Add Alpha дважды, Add Beta, Remove Alpha, Check isItem(), Clear All. Один Alpha, затем только Beta, после очистки пусто. |
| TC-INT-002 | P1 | Fast Delay. В окне 1440 × 900 переместить указатель в (1200, 855) сразу после появления элемента, затем повторить после завершения анимации. Проверить порядок mouseenter и animationend. Через 1800 мс сообщение должно оставаться видимым. Увести указатель и проверить исчезновение. Persistent сохраняется до очистки. |
| TC-INT-003 | P1 | Push Tracked Toast, Remove Last. Проверить show и hide с одинаковым ID. Повторить закрытие во время входа. |
| TC-BND-001 | P1 | Push Special ID, Remove Special ID, Push Unicode, Push XSS String, Numeric 0, Empty Strings, Whitespace, Long Unbroken. Проверить буквальный текст, отсутствие внедрённых элементов и корректное удаление. |
| TC-BND-002 | P1 | Push 5 Toasts, менять limit 1/2/4/6/8, full, all. Проверить видимое количество, доступность последнего элемента и очистку. |
| TC-RSP-001 | P1 | Push Sticky (No Close) на ширинах 320, 375, 768, 1024, 1440, 1920. Проверить границы и перенос. На iOS проверить касание и закрытие. |
| TC-A11Y-001 | P1 | Push Polite Status, Assertive Alert, Custom ARIA. Проверить роль, live, atomic, имя области, размер кнопки и закрытие клавиатурой. |
| TC-LOG-001 | P1 | Push Active Timer Toast, Toggle Mount дважды. Проверить удаление узлов, чистое повторное монтирование, ошибки и предупреждения. |
