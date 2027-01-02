import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToAbstract - Базовый класс трансформации`}),`
`,c.jsx(t.h1,{id:`абстрактный-класс-propertiestoabstract`,children:`Абстрактный класс PropertiesToAbstract`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToAbstract`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),` служит фундаментом для всех процессов преобразования свойств (токенов) в системе. Он определяет общий жизненный цикл трансформации: от инициализации данных до их сохранения в кэш.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизация жизненного цикла`}),` — гарантирует единый порядок выполнения операций (`,c.jsx(t.code,{children:`init`}),` -> `,c.jsx(t.code,{children:`write`}),`) во всех наследниках.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с PropertiesItems`}),` — обеспечивает централизованное управление элементами свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление кэшем`}),` — автоматизирует процесс записи промежуточных результатов в указанный файл.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Поскольку класс является абстрактным, он не может быть создан напрямую. Он предназначен для расширения конкретными классами трансформации (например, для генерации SCSS или JSON).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример реализации наследника:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`class MyPropertiesTransformer extends PropertiesToAbstract {
  protected readonly FILE_CACHE = 'my-cache-file.json'

  protected init(): void {
    // Логика инициализации и трансформации
    console.log('Transforming data...')
  }
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsx(t.p,{children:`Запускает полный цикл трансформации. Этот метод является публичной точкой входа и обеспечивает строгую последовательность действий: сначала инициализация данных, затем их запись.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new MyPropertiesTransformer(items);
transformer.to(); // Запуск процесса
`})}),`
`,c.jsxs(t.h3,{id:`init-abstract`,children:[c.jsx(t.code,{children:`init`}),` (abstract)`]}),`
`,c.jsx(t.p,{children:`Абстрактный защищенный метод, который должен быть реализован в классах-наследниках. В этом методе должна быть сосредоточена основная логика обработки данных.`}),`
`,c.jsxs(t.h3,{id:`write-protected`,children:[c.jsx(t.code,{children:`write`}),` (protected)`]}),`
`,c.jsxs(t.p,{children:[`Записывает текущее состояние элементов свойств (`,c.jsx(t.code,{children:`PropertiesItems`}),`) в файл, путь к которому определен в `,c.jsx(t.code,{children:`FILE_CACHE`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(t.h3,{id:`file_cache-abstract`,children:[c.jsx(t.code,{children:`FILE_CACHE`}),` (abstract)`]}),`
`,c.jsx(t.p,{children:`Абстрактное свойство, определяющее путь к файлу, в который будут сохранены результаты трансформации. Должно быть переопределено в каждом конкретном классе-наследнике.`}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`создание-кастомного-трансформера`,children:`Создание кастомного трансформера`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`export class PropertiesToCustom extends PropertiesToAbstract {
  protected readonly FILE_CACHE = 'custom-tokens.json'

  protected init(): void {
    // Пример модификации данных перед записью
    forEach(this.items, (item) => {
      item.myData = 'processed'
    })
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};