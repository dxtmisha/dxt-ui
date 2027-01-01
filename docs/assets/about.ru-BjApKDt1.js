import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/# О библиотеке`}),`
`,c.jsx(t.h1,{id:`dxtmishamedia`,children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`,rel:`nofollow`,children:`@dxtmisha/media`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/media`}),` — это легковесный пакет медиаресурсов, векторных иконок и географических данных для дизайн-системы DXT UI и современных веб-приложений. Он объединяет классификацию форматов файлов, метаданные социальных сетей, векторные флаги стран и географические справочники ISO 3166-1 в модульной структуре с поддержкой tree-shaking и нулевыми внешними зависимостями.`]}),`
`,c.jsx(t.h2,{id:`установка`,children:`Установка`}),`
`,c.jsx(t.p,{children:`Установите пакет через npm:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @dxtmisha/media
`})}),`
`,c.jsx(t.h2,{id:`зачем-нужна-эта-библиотека`,children:`Зачем нужна эта библиотека?`}),`
`,c.jsx(t.p,{children:`Любое современное веб-приложение решает повторяющиеся задачи: обработка файлов, ввод профилей социальных сетей, международная локализация (выбор страны, телефонные коды, флаги). Ручное хранение разрозненных наборов SVG, дублирование MIME-типов и копирование списков стран между проектами неизбежно приводит к ошибкам и раздуванию кодовой базы.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/media`}),` решает эти задачи в рамках единой, оптимизированной библиотеки:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ноль внешних зависимостей`}),` — только оптимизированные SVG-ассеты, чистые данные и легковесные TypeScript-классы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tree-shaking и модульные экспорты`}),` — подключайте только нужные словари, флаги или утилиты без лишнего веса в бандле.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоморфность и безопасность для SSR`}),` — библиотека полностью фреймворк-агностична и работает одинаково надежно в Vue 3, Nuxt, React, Vite и Node.js.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsx(t.h3,{id:`1-классификация-файлов-и-векторные-иконки`,children:`1. Классификация файлов и векторные иконки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`MediaFile`})}),` — парсинг URL, путей, расширений и браузерных объектов `,c.jsx(t.code,{children:`File`}),`. Извлекает базовые имена файлов, определяет категории (изображения, видео, документы, архивы и др.) и подбирает соответствующие векторные SVG-иконки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`MediaFiles`})}),` — статический каталог форматов: поиск по более чем 85 расширениям, сопоставление по MIME-типам и предоставление нейтральных иконок категорий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`MediaFileIcon`})}),` — реестр кастомных иконок для переопределения и глобальной регистрации пользовательской SVG-графики.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`fileIcons`}),` и `,c.jsx(t.code,{children:`registerFileIcons`})]}),` — доступ ко всему каталогу иконок через словарь `,c.jsx(t.code,{children:`fileIcons`}),` или их мгновенная регистрация в `,c.jsx(t.code,{children:`MediaFileIcon`}),` через `,c.jsx(t.code,{children:`registerFileIcons`}),` из `,c.jsx(t.code,{children:`@dxtmisha/media/files`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`2-социальные-сети-и-профили`,children:`2. Социальные сети и профили`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`MediaSocial`})}),` — поддержка более 35 глобальных и региональных социальных платформ (GitHub, Telegram, LinkedIn, X, WeChat, Zalo и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Помощники ссылок`}),` — генерация канонических ссылок на профили по логину (`,c.jsx(t.code,{children:`getUrl`}),`) и извлечение чистого имени пользователя из URL (`,c.jsx(t.code,{children:`getValue`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`socialIcons`}),` и `,c.jsx(t.code,{children:`registerSocialIcons`})]}),` — доступ к словарю брендовых векторных иконок через `,c.jsx(t.code,{children:`socialIcons`}),` или их регистрация в реестре `,c.jsx(t.code,{children:`MediaSocial`}),` с помощью `,c.jsx(t.code,{children:`registerSocialIcons`}),` из `,c.jsx(t.code,{children:`@dxtmisha/media/socials`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`3-флаги-стран-и-географические-данные`,children:`3. Флаги стран и географические данные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Более 250 флагов стран`}),` — векторные SVG-флаги для всех территорий стандарта ISO 3166-1 alpha-2 через `,c.jsx(t.code,{children:`@dxtmisha/media/flags`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оптимизированный WebP-спрайт`}),` — единый растровый спрайт (`,c.jsx(t.code,{children:`flags.webp`}),`) со стилями (`,c.jsx(t.code,{children:`style.css`}),`) для максимальной производительности в длинных списках и селекторах стран.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Географический справочник (`,c.jsx(t.code,{children:`geo.json`}),`)`]}),` — названия стран, коды ISO, международные телефонные коды, маски ввода номеров и часовые пояса.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`модульные-экспорты`,children:`Модульные экспорты`}),`
`,c.jsx(t.p,{children:`Пакет разделен на независимые субпути для точечного импорта:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Основная точка входа (классы, каталоги, гео-данные)
import { MediaFile, MediaFiles, MediaSocial, geo } from '@dxtmisha/media'

// Словарь иконок файлов и функция пакетной регистрации
import { fileIcons, registerFileIcons } from '@dxtmisha/media/files'

// Прямой импорт векторных флагов
import { UsSvg, VnSvg, RuSvg } from '@dxtmisha/media/flags'

// Словарь иконок соцсетей и функция пакетной регистрации
import { socialIcons, registerSocialIcons } from '@dxtmisha/media/socials'
`})}),`
`,c.jsx(t.h2,{id:`принципы-разработки`,children:`Принципы разработки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Dependencies`}),` — полностью автономная библиотека без сторонних пакетов в runtime.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Строгая типизация`}),` — полная TypeScript-типизация, перечисления (`,c.jsx(t.code,{children:`MediaFileCategory`}),`, `,c.jsx(t.code,{children:`MediaFileGroup`}),`, `,c.jsx(t.code,{children:`InputSocialType`}),`) и интерфейсы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фокус на производительности`}),` — минимальный размер и возможность импортировать ассеты по отдельности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Готовность к SSR`}),` — предсказуемое выполнение на клиенте и сервере без обращения к DOM-глобалам.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};