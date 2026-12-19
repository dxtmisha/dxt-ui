import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-flags - Генератор спрайтов флагов`}),`
`,c.jsx(n.h1,{id:`dxt-flags`,children:`dxt-flags`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-flags`}),` предоставляет автоматизированную утилиту для компиляции директории SVG-иконок флагов в единый оптимизированный файл спрайта WebP и создания соответствующего CSS-файла с маппингом позиций. Под капотом она использует класс `,c.jsx(n.code,{children:`DesignFlags`}),` для рендеринга на основе холста и расчета параметров сетки.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Примечание`}),`: Этот скрипт предназначен исключительно для внутреннего использования в репозитории проекта `,c.jsx(n.code,{children:`dxt-ui`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая сборка спрайта`}),`: Объединяет множество отдельных файлов SVG в один высокопроизводительный спрайт WebP.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамический маппинг позиций`}),`: Автоматически вычисляет точные процентные координаты для каждого флага и генерирует CSS-стили с утилитарными классами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Масштабирование High-DPI`}),`: Рендерит флаги с помощью высокопроизводительных графических библиотек с коэффициентом масштабирования 2x для достижения максимальной четкости.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(n.p,{children:`Процесс генерации флагов автоматизирует сборку спрайта и утилитарных стилей:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Скрипт сканирует стандартную директорию иконок флагов на наличие всех файлов с расширением `,c.jsx(n.code,{children:`.svg`}),`.`]}),`
`,c.jsx(n.li,{children:`Он инициализирует пустой холст с помощью графических инструментов, рассчитывая количество столбцов и строк сетки на основе количества найденных флагов.`}),`
`,c.jsx(n.li,{children:`Он перебирает обнаруженные файлы SVG, загружая каждый в память и рисуя их в рассчитанных позициях сетки с сохранением отступов и пропорций макета.`}),`
`,c.jsx(n.li,{children:`Он записывает координаты и имена каждого флага для построения карты соответствия позиций.`}),`
`,c.jsxs(n.li,{children:[`Он экспортирует буфер объединенного холста в файл изображения спрайта `,c.jsx(n.code,{children:`.webp`}),` и записывает утилитарный файл стилей, содержащий CSS-маппинг фонового позиционирования.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`настройка-и-запуск`,children:`Настройка и запуск`}),`
`,c.jsxs(n.p,{children:[`Для работы генератора не требуются сложные конфигурации. Просто поместите ваши SVG-иконки флагов в стандартную директорию `,c.jsx(n.code,{children:`src/assets/flags`}),`.`]}),`
`,c.jsx(n.p,{children:`Чтобы запустить компиляцию спрайта и таблицы стилей, выполните:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-flags
`})}),`
`,c.jsx(n.h2,{id:`структура-генерируемых-файлов`,children:`Структура генерируемых файлов`}),`
`,c.jsx(n.p,{children:`После успешного выполнения инструмент экспортирует сгенерированные ресурсы напрямую по настроенным путям в рабочем пространстве:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`src/assets/flags.webp`}),`: Готовый объединенный High-DPI файл спрайта, содержащий все иконки флагов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`src/styles/flags.css`}),`: Сгенерированная таблица стилей CSS, сопоставляющая каждый класс-модификатор отдельного флага (например, `,c.jsx(n.code,{children:`.ui-sys-flags--ru`}),`) с его точным процентным значением фонового позиционирования.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};