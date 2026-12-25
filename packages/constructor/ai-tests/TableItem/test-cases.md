# TableItem: тест-кейсы

Окружение: Chrome, Firefox, WebKit (Playwright), 1440×900, если не указано иное. Демо: `/component-table-item`.

| ID | Сценарий |
|---|---|
| `TC-VIS-001` | Базовый рендер, align, alignVertical, разделители |
| `TC-VIS-002` | RTL |
| `TC-VIS-003` | Тёмная тема |
| `TC-INT-001` | selected / disabled, мышь и клавиатура |
| `TC-INT-002` | labelClamp при ширине 375 |
| `TC-INT-003` | isSkeleton, mount/unmount |
| `TC-INT-004` | Закреплённый угол при вертикальной прокрутке |
| `TC-INT-005` | Фон закреплённой сверху ячейки |
| `TC-INT-006` | selected + stickyLeft |
| `TC-INT-007` | value → data-value, keyItem → ключ рендеринга |
| `TC-INT-008` | tag=th: aria-selected по переключателю |
| `TC-INT-009` | stickyTop: прокрутка с клавиатуры |
| `TC-BND-001` | 0, пустая строка, пробелы, Unicode, HTML-строка |
| `TC-BND-002` | colspan, rowspan, tag=th |
| `TC-BND-003` | labelClamp и длинное слово без пробелов |
| `TC-RSP-001` | 1440 / 768 / 375 / 320 |
| `TC-RSP-002` | Safari на iOS Simulator |
| `TC-A11Y-001` | axe по странице демо |
| `TC-A11Y-002` | Замечания axe по самой демо-странице |
| `TC-A11Y-003` | forced-colors: selected и disabled |
| `TC-A11Y-004` | Интервалы текста WCAG 1.4.12, ширина 720px |
| `TC-LOG-001` | Консоль |
| `TC-LOG-002` | Гидратация |
