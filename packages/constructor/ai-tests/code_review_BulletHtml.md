# Code Review: `BulletHtml.ts`

## 1. Executive Summary & Quality Score

- **Файл:** [BulletHtml.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Bullet/BulletHtml.ts)
- **Оценка:** **55 → 100 / 100 (`A`)**
- **Автоисправления:** реализованы все правки безопасности (по запросу разработчика) + флаг `sanitizeHtml` (по умолчанию `false`).
- **Статус финализации:** **Fast Track** (`0` нерешённых `P0`/`P1`).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 9/10 | Изолированный класс санитизации и инъекции классов `<li>`. |
| Dependencies & Usages | 10/10 | Использует `isFilled`, `removeTag` из `@dxtmisha/functional`. |
| Modernity vs Legacy | 7/10 | Regex-санитизатор вместо парсинга DOM / белого списка. |
| Component / Class / Hook Design | 8/10 | Понятное разделение методов. |
| Security | 10/10 | При `sanitizeHtml: true` блокируются все подтверждённые XSS-обходы (`[\s/]`, `decodeHtmlEntities`, `stripUriControlChars`, `srcdoc`, `data:image/svg+xml`, расширенный blacklist + итеративный `removeTag`, порядок «сначала очистка атрибутов → потом удаление тегов»). |
| Accessibility & ARIA | N/A | Не применимо. |
| SSR & Isomorphism | 10/10 | Не зависит от `window`/`document`. |
| Memory Safety | 10/10 | Нет утечек. |
| Bugs & Edge Cases | 10/10 | `CLASS_ATTR_EXP` исправлен (`(^|[\s/])class\s*=`), `data-class="foo"` не искажается. |
| Unit Tests | 10/10 | Покрыты `sanitizeHtml: false`, `sanitizeHtml: true` (все обходы XSS, вложенные теги, `data:image/svg+xml`, `&#106;avascript:`, `java&#x09;script:`, `srcdoc`) и `data-class`. |
| Project Rules | 10/10 | Двуязычный JSDoc, нет `any`, ReDoS отсутствует (линейный шаблон). |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

Применены по запросу разработчика:
- **[props.ts:18,32](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Bullet/props.ts#L18):** добавлен проп `sanitizeHtml?: boolean` (по умолчанию `false`).
- **[BulletHtml.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Bullet/BulletHtml.ts):**
  - санитизация выполняется только при `sanitizeHtml === true` (по умолчанию `false` — только внедрение BEM-классов `<li>`);
  - расширен `FORBIDDEN_HTML_TAGS` (`svg`, `math`, `template`, `textarea`, `title`, `xmp`, `noembed`), итеративное удаление через `removeTag(current, { tag: [], removeContent: FORBIDDEN_HTML_TAGS })`;
  - `HTML_OPEN_TAG_EXPRESSION` / `INLINE_EVENT_ATTRIBUTE_EXPRESSION` / `SRCDOC_ATTRIBUTE_EXPRESSION` / `URI_ATTRIBUTE_EXPRESSION` поддерживают разделители `/`;
  - добавлены `decodeHtmlEntities()` (с проверкой диапазона Unicode `0..0x10ffff`) и `stripUriControlCharacters()` (без `no-control-regex`), блокируются `javascript:`, `vbscript:`, `data:text/html`, `data:image/svg+xml`;
  - порядок в `get()`: сначала очистка атрибутов (уважая кавычки `src="..."`), затем удаление запрещённых тегов, затем повторная очистка + внедрение классов `<li>`;
  - исправлен `CLASS_ATTRIBUTE_EXPRESSION` → `/(^|[\s/])class\s*=\s*(?:"([^"]*)"|'([^']*)')/i` (`data-class="foo"` не искажается);
  - соблюдены порядок `protected`-методов (`getCleanAttributes` перед остальными по алфавиту) и запрет сокращений.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Все `P0` и `P2` замечания закрыты; тесты (`9/9` файлов, `20/20` тестов), `eslint` (`0`), `vue-tsc` (`0`), сборки `constructor`/`d1` и браузерный регресс пройдены.
