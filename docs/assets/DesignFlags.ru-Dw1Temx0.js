import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignFlags - Генератор спрайтов флагов`}),`
`,c.jsx(t.h1,{id:`класс-designflags`,children:`Класс DesignFlags`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignFlags`}),` предоставляет автоматизированное решение для генерации оптимизированных спрайтов изображений из коллекции SVG-иконок флагов. Он управляет рендерингом на основе холста, расчетом сетки и созданием файлов CSS-маппинга для эффективного отображения иконок с использованием позиционирования фона.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Примечание`}),`: Этот класс предназначен исключительно для внутреннего использования в репозитории проекта `,c.jsx(t.code,{children:`dxt-ui`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая сборка спрайта`}),` — объединяет множество отдельных SVG-файлов в один оптимизированный спрайт формата `,c.jsx(t.code,{children:`.webp`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическая генерация CSS`}),` — автоматически создает утилитарные классы с точными значениями `,c.jsx(t.code,{children:`background-position`}),` для каждого флага.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Настраиваемая сетка`}),` — позволяет настраивать размеры флагов и количество колонок в результирующем изображении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рендеринг на базе холста`}),` — использует высокопроизводительную обработку изображений для плавного преобразования и масштабирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение пропорций`}),` — гарантирует центрирование флагов внутри ячеек сетки с сохранением оригинальных пропорций дизайна.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Для инициализации генератора укажите исходную директорию и желаемые пропорции вывода.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — путь к директории, где расположены исходные SVG-иконки флагов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width: number`}),` — целевая ширина одного флага в сгенерированном спрайте (по умолчанию: 96).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height: number`}),` — целевая высота одного флага в сгенерированном спрайте (по умолчанию: 72).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns: number`}),` — количество колонок иконок в сетке спрайта (по умолчанию: 12).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignFlags } from '@dxtmisha/scripts/ui'

const generator = new DesignFlags('assets/flags', 64, 48)
generator.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<void>`}),` — координирует весь процесс: чтение файлов, отрисовку на холсте, сохранение изображения и запись CSS-файла.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLines(): number`}),` — вычисляет общее количество строк, необходимых в сетке спрайта, на основе количества файлов и лимита колонок.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`рабочий-процесс-генерации`,children:`Рабочий процесс генерации`}),`
`,c.jsxs(t.p,{children:[`При выполнении `,c.jsx(t.code,{children:`make()`}),` класс выполняет следующие шаги:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обнаружение`}),`: сканирует исходную директорию на наличие `,c.jsx(t.code,{children:`.svg`}),` файлов и инициализирует размеры сетки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расчет макета`}),`: определяет смещения плиток и поля центрирования для указанных размеров флагов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отрисовка на холсте`}),`: итеративно загружает каждое изображение и рисует его на холсте спрайта в рассчитанных координатах сетки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сбор данных`}),`: записывает имя и координаты каждого флага для создания данных маппинга.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Экспорт ресурсов`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`сохраняет содержимое холста как изображение `,c.jsx(t.code,{children:`webp`}),` в директории `,c.jsx(t.code,{children:`assets`}),`.`]}),`
`,c.jsxs(t.li,{children:[`генерирует файл `,c.jsx(t.code,{children:`flags.css`}),` с определениями корневых переменных и индивидуальными классами-модификаторами `,c.jsx(t.code,{children:`--[name]`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`реализация-стилей`,children:`Реализация стилей`}),`
`,c.jsxs(t.p,{children:[`Сгенерированный CSS использует централизованный класс `,c.jsx(t.code,{children:`.ui-sys-flags`}),`, который хранит переменные размеров и ссылку на фоновое изображение. Индивидуальные модификаторы (например, `,c.jsx(t.code,{children:`.ui-sys-flags--ru`}),`) затем обновляют `,c.jsx(t.code,{children:`background-position`}),` для изоляции конкретных иконок, сводя к минимуму количество вызовов отрисовки в браузере и HTTP-запросов.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};