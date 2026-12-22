# Тест-кейсы: CarouselPaginationItem

Стенд: `/component-carousel-pagination-item` (packages/demo).

| ID | P | Сценарий | Ожидание |
|---|---|---|---|
| TC-VIS-001 | P1 | bullet/dot/line, горизонт и вертикаль | размеры по токенам, выбранный отличим |
| TC-VIS-002 | P2 | состояния в светлой теме | состояния различимы |
| TC-VIS-003 | P2 | тёмная тема | токены инвертируются |
| TC-VIS-004 | P2 | iOS Safari | рендер как в Chromium |
| TC-INT-001 | P1 | клик по элементу tablist | выбор и `click`/`clickLite` |
| TC-INT-002 | P1 | Enter и Space | выбор, без нативного повторного клика |
| TC-INT-003 | P1 | readonly/disabled: клик, Enter, Space | событий нет |
| TC-INT-004 | P2 | переключение selected/scale/type/vertical/disabled, slot, expose, v-if | DOM следует состоянию |
| TC-BND-001 | P2 | 0, "0", -1, "", null, undefined, Unicode, HTML в метке | корректные метки, без инъекции |
| TC-BND-002 | P3 | `to`/`href` | предсказуемое поведение |
| TC-RSP-001 | P2 | 375 и 320 px | нет горизонтального скролла |
| TC-RSP-002 | P2 | RTL | нет переполнения |
| TC-A11Y-001 | P1 | контраст ≥ 3:1 | |
| TC-A11Y-002 | P1 | видимый фокус ≥ 3:1 | |
| TC-A11Y-003 | P1 | forced-colors | индикаторы видны |
| TC-A11Y-004 | P2 | цель ≥ 24 px или достаточный интервал | |
| TC-A11Y-005 | P2 | клавиатурный доступ к группе | все элементы достижимы |
| TC-A11Y-006 | P3 | reduced motion | переходы отключены |
| TC-LOG-001 | P1 | консоль | нет ошибок |
