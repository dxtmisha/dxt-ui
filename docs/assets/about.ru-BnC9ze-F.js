import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/media/# О библиотеке`}),`
`,c.jsx(n.h1,{id:`dxtmishamedia`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`,rel:`nofollow`,children:`@dxtmisha/media`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/media`}),` — это легковесный пакет медиаресурсов, векторных иконок и географических данных для дизайн-системы DXT UI и современных веб-приложений. Он объединяет классификацию форматов файлов, метаданные социальных сетей, векторные флаги стран и географические справочники ISO 3166-1 в модульной структуре с поддержкой tree-shaking и нулевыми внешними зависимостями.`]}),`
`,c.jsx(n.h2,{id:`установка`,children:`Установка`}),`
`,c.jsx(n.p,{children:`Установите пакет через npm:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/media
`})}),`
`,c.jsx(n.h2,{id:`зачем-нужна-эта-библиотека`,children:`Зачем нужна эта библиотека?`}),`
`,c.jsx(n.p,{children:`Любое современное веб-приложение решает повторяющиеся задачи: обработка файлов, ввод профилей социальных сетей, международная локализация (выбор страны, телефонные коды, флаги). Ручное хранение разрозненных наборов SVG, дублирование MIME-типов и копирование списков стран между проектами неизбежно приводит к ошибкам и раздуванию кодовой базы.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/media`}),` решает эти задачи в рамках единой, оптимизированной библиотеки:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ноль внешних зависимостей`}),` — только оптимизированные SVG-ассеты, чистые данные и легковесные TypeScript-классы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tree-shaking и модульные экспорты`}),` — подключайте только нужные словари, флаги или утилиты без лишнего веса в бандле.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоморфность и безопасность для SSR`}),` — библиотека полностью фреймворк-агностична и работает одинаково надежно в Vue 3, Nuxt, React, Vite и Node.js.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsx(n.h3,{id:`1-классификация-файлов-и-векторные-иконки`,children:`1. Классификация файлов и векторные иконки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`MediaFile`})}),` — парсинг URL, путей, расширений и браузерных объектов `,c.jsx(n.code,{children:`File`}),`. Извлекает базовые имена файлов, определяет категории (изображения, видео, документы, архивы и др.) и подбирает соответствующие векторные SVG-иконки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`MediaFiles`})}),` — статический каталог форматов: поиск по более чем 85 расширениям, сопоставление по MIME-типам и предоставление нейтральных иконок категорий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`MediaFileIcon`})}),` — реестр кастомных иконок для переопределения и глобальной регистрации пользовательской SVG-графики.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`fileIcons`}),` и `,c.jsx(n.code,{children:`registerFileIcons`})]}),` — доступ ко всему каталогу иконок через словарь `,c.jsx(n.code,{children:`fileIcons`}),` или их мгновенная регистрация в `,c.jsx(n.code,{children:`MediaFileIcon`}),` через `,c.jsx(n.code,{children:`registerFileIcons`}),` из `,c.jsx(n.code,{children:`@dxtmisha/media/files`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-социальные-сети-и-профили`,children:`2. Социальные сети и профили`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`MediaSocial`})}),` — поддержка более 35 глобальных и региональных социальных платформ (GitHub, Telegram, LinkedIn, X, WeChat, Zalo и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Помощники ссылок`}),` — генерация канонических ссылок на профили по логину (`,c.jsx(n.code,{children:`getUrl`}),`) и извлечение чистого имени пользователя из URL (`,c.jsx(n.code,{children:`getValue`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`socialIcons`}),` и `,c.jsx(n.code,{children:`registerSocialIcons`})]}),` — доступ к словарю брендовых векторных иконок через `,c.jsx(n.code,{children:`socialIcons`}),` или их регистрация в реестре `,c.jsx(n.code,{children:`MediaSocial`}),` с помощью `,c.jsx(n.code,{children:`registerSocialIcons`}),` из `,c.jsx(n.code,{children:`@dxtmisha/media/socials`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-флаги-стран-и-географические-данные`,children:`3. Флаги стран и географические данные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Более 250 флагов стран`}),` — векторные SVG-флаги для всех территорий стандарта ISO 3166-1 alpha-2 через `,c.jsx(n.code,{children:`@dxtmisha/media/flags`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оптимизированный WebP-спрайт`}),` — единый растровый спрайт (`,c.jsx(n.code,{children:`flags.webp`}),`) со стилями (`,c.jsx(n.code,{children:`style.css`}),`) для максимальной производительности в длинных списках и селекторах стран.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Географический справочник (`,c.jsx(n.code,{children:`geo.json`}),`)`]}),` — названия стран, коды ISO, международные телефонные коды, маски ввода номеров и часовые пояса.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`модульные-экспорты`,children:`Модульные экспорты`}),`
`,c.jsx(n.p,{children:`Пакет разделен на независимые субпути для точечного импорта:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Основная точка входа (классы, каталоги, гео-данные)
import { MediaFile, MediaFiles, MediaSocial, geo } from '@dxtmisha/media'

// Словарь иконок файлов и функция пакетной регистрации
import { fileIcons, registerFileIcons } from '@dxtmisha/media/files'

// Прямой импорт векторных флагов
import { UsSvg, VnSvg, RuSvg } from '@dxtmisha/media/flags'

// Словарь иконок соцсетей и функция пакетной регистрации
import { socialIcons, registerSocialIcons } from '@dxtmisha/media/socials'
`})}),`
`,c.jsx(n.h2,{id:`принципы-разработки`,children:`Принципы разработки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Dependencies`}),` — полностью автономная библиотека без сторонних пакетов в runtime.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строгая типизация`}),` — полная TypeScript-типизация, перечисления (`,c.jsx(n.code,{children:`MediaFileCategory`}),`, `,c.jsx(n.code,{children:`MediaFileGroup`}),`, `,c.jsx(n.code,{children:`InputSocialType`}),`) и интерфейсы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фокус на производительности`}),` — минимальный размер и возможность импортировать ассеты по отдельности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Готовность к SSR`}),` — предсказуемое выполнение на клиенте и сервере без обращения к DOM-глобалам.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};