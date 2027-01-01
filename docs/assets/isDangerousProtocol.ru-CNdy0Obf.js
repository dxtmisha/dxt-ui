import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Functions/isDangerousProtocol - Обнаружение опасных протоколов URL`}),`
`,c.jsx(t.h1,{id:`isdangerousprotocol`,children:c.jsx(t.code,{children:`isDangerousProtocol`})}),`
`,c.jsxs(t.p,{children:[`Функция безопасности, предназначенная для обнаружения опасных исполняемых схем URL (таких как `,c.jsx(t.code,{children:`javascript:`}),`, `,c.jsx(t.code,{children:`data:`}),` и `,c.jsx(t.code,{children:`vbscript:`}),`). Позволяет эффективно предотвратить межсайтовый скриптинг (XSS) и атаки внедрения протоколов в ссылках, пользовательском вводе и обработчиках профилей социальных сетей.`]}),`
`,c.jsx(t.h2,{id:`защита-от-обходов-и-безопасность-evasion-protection`,children:`Защита от обходов и безопасность (Evasion Protection)`}),`
`,c.jsxs(t.p,{children:[`Злоумышленники часто маскируют опасные протоколы с помощью различных техник обхода, которые браузеры нормализуют перед исполнением скрипта. `,c.jsx(t.code,{children:`isDangerousProtocol`}),` надёжно нейтрализует данные векторы атак:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Удаление пробельных символов:`}),` отсекает начальные пробелы ASCII, символы табуляции, переводы строк, а также пробельные разделители Unicode (неразрывный пробел `,c.jsx(t.code,{children:`\\u00A0`}),`, идеографический пробел `,c.jsx(t.code,{children:`\\u3000`}),`, четвертные пробелы, математические пробелы, разделители строк и абзацев).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтрация управляющих символов:`}),` игнорирует управляющие символы ASCII C0 (`,c.jsx(t.code,{children:`0x00–0x1F`}),`, включая нулевые байты `,c.jsx(t.code,{children:`\\0`}),`, табуляцию и возврат каретки), символ `,c.jsx(t.code,{children:`DEL`}),` (`,c.jsx(t.code,{children:`0x7F`}),`) и управляющие символы C1 (`,c.jsx(t.code,{children:`0x80–0x9F`}),`) на любой позиции внутри схемы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нейтрализация символов нулевой ширины:`}),` обнаруживает и пропускает невидимые форматирующие символы Unicode (Zero-Width Space `,c.jsx(t.code,{children:`\\u200B`}),`, Zero-Width Non-Joiner `,c.jsx(t.code,{children:`\\u200C`}),`, Zero-Width Joiner `,c.jsx(t.code,{children:`\\u200D`}),`, Word Joiner `,c.jsx(t.code,{children:`\\u2060`}),` и Byte Order Mark `,c.jsx(t.code,{children:`\\uFEFF`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от DoS и ReDoS:`}),` парсинг схемы ограничен константным буфером (`,c.jsx(t.code,{children:`MAX_PROTOCOL_SCHEME_LENGTH = 15`}),`), что гарантирует время работы $O(1)$ и исключает аллокацию полноразмерных строк в оперативной памяти даже при обработке многомегабайтных строк.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оптимизированный ранний выход:`}),` полностью исключает выполнение регулярного выражения для строк, не содержащих двоеточия `,c.jsx(t.code,{children:`:`}),`, обеспечивая максимальную скорость работы для стандартных никнеймов и идентификаторов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — Проверяемое значение (строка, URL, имя пользователя или произвольные данные из рантайма).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`возвращает`,children:`Возвращает`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если значение содержит опасную исполняемую схему (`,c.jsx(t.code,{children:`javascript:`}),`, `,c.jsx(t.code,{children:`data:`}),` или `,c.jsx(t.code,{children:`vbscript:`}),`), и `,c.jsx(t.code,{children:`false`}),` в противном случае.`]}),`
`,c.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isDangerousProtocol } from '@dxtmisha/media'

// Прямые ссылки с опасными протоколами
isDangerousProtocol('javascript:alert(1)') // true
isDangerousProtocol('data:text/html,<script>alert(1)<\/script>') // true
isDangerousProtocol('vbscript:msgbox(1)') // true

// Попытки маскировки и обхода фильтров
isDangerousProtocol('   javascript:alert(1)') // true (ведущие пробелы)
isDangerousProtocol('\\u00A0javascript:alert(1)') // true (Unicode NBSP)
isDangerousProtocol('java\\0script:alert(1)') // true (встроенный нулевой байт)
isDangerousProtocol('j\\u200Ba\\uFEFFv\\u2060ascript:alert(1)') // true (символы нулевой ширины)
isDangerousProtocol('JAVASCRIPT:void(0)') // true (нечувствительно к регистру)

// Безопасные стандартные протоколы, домены и никнеймы
isDangerousProtocol('https://github.com/dxtmisha') // false
isDangerousProtocol('mailto:support@example.com') // false
isDangerousProtocol('tel:+1234567890') // false
isDangerousProtocol('dxtmisha') // false
isDangerousProtocol('@dxtmisha') // false
isDangerousProtocol('/path/to/resource') // false

// Нестроковые или пустые рантайм-значения
isDangerousProtocol(undefined) // false
isDangerousProtocol(null) // false
isDangerousProtocol(12345) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};