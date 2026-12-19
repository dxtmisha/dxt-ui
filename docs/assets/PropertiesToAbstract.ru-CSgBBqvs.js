import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToAbstract - Базовый класс трансформации`}),`
`,c.jsx(n.h1,{id:`абстрактный-класс-propertiestoabstract`,children:`Абстрактный класс PropertiesToAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),` служит фундаментом для всех процессов преобразования свойств (токенов) в системе. Он определяет общий жизненный цикл трансформации: от инициализации данных до их сохранения в кэш.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизация жизненного цикла`}),` — гарантирует единый порядок выполнения операций (`,c.jsx(n.code,{children:`init`}),` -> `,c.jsx(n.code,{children:`write`}),`) во всех наследниках.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с PropertiesItems`}),` — обеспечивает централизованное управление элементами свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление кэшем`}),` — автоматизирует процесс записи промежуточных результатов в указанный файл.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Поскольку класс является абстрактным, он не может быть создан напрямую. Он предназначен для расширения конкретными классами трансформации (например, для генерации SCSS или JSON).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример реализации наследника:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToAbstract, PropertiesItems } from '@dxtmisha/scripts'

class MyPropertiesTransformer extends PropertiesToAbstract {
  protected readonly FILE_CACHE = 'my-cache-file.json'

  protected init(): void {
    // Логика инициализации и трансформации
    console.log('Transforming data...')
  }
}
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`to`,children:c.jsx(n.code,{children:`to`})}),`
`,c.jsx(n.p,{children:`Запускает полный цикл трансформации. Этот метод является публичной точкой входа и обеспечивает строгую последовательность действий: сначала инициализация данных, затем их запись.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new MyPropertiesTransformer(items);
transformer.to(); // Запуск процесса
`})}),`
`,c.jsxs(n.h3,{id:`init-abstract`,children:[c.jsx(n.code,{children:`init`}),` (abstract)`]}),`
`,c.jsx(n.p,{children:`Абстрактный защищенный метод, который должен быть реализован в классах-наследниках. В этом методе должна быть сосредоточена основная логика обработки данных.`}),`
`,c.jsxs(n.h3,{id:`write-protected`,children:[c.jsx(n.code,{children:`write`}),` (protected)`]}),`
`,c.jsxs(n.p,{children:[`Записывает текущее состояние элементов свойств (`,c.jsx(n.code,{children:`PropertiesItems`}),`) в файл, путь к которому определен в `,c.jsx(n.code,{children:`FILE_CACHE`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(n.h3,{id:`file_cache-abstract`,children:[c.jsx(n.code,{children:`FILE_CACHE`}),` (abstract)`]}),`
`,c.jsx(n.p,{children:`Абстрактное свойство, определяющее путь к файлу, в который будут сохранены результаты трансформации. Должно быть переопределено в каждом конкретном классе-наследнике.`}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`создание-кастомного-трансформера`,children:`Создание кастомного трансформера`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToAbstract, PropertiesItems } from '@dxtmisha/scripts'

export class PropertiesToCustom extends PropertiesToAbstract {
  protected readonly FILE_CACHE = 'custom-tokens.json'

  protected init(): void {
    // Пример модификации данных перед записью
    forEach(this.items, (item) => {
      item.myData = 'processed'
    })
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};