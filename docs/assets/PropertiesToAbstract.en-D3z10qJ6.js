import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToAbstract - Base Transformation Class`}),`
`,c.jsx(t.h1,{id:`propertiestoabstract-class`,children:`PropertiesToAbstract Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToAbstract`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToAbstract`}),` class serves as the foundation for all property (token) transformation processes within the system. It defines a common transformation lifecycle, ranging from data initialization to cache persistence.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lifecycle Standardization`}),` — ensures a consistent execution order (`,c.jsx(t.code,{children:`init`}),` -> `,c.jsx(t.code,{children:`write`}),`) across all subclasses.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`PropertiesItems Integration`}),` — provide centralized management of property items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Management`}),` — automates the process of writing intermediate results to a specified file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`As an abstract class, it cannot be instantiated directly. It is intended to be extended by concrete transformation classes (e.g., for SCSS or JSON generation).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example subclass implementation:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`class MyPropertiesTransformer extends PropertiesToAbstract {
  protected readonly FILE_CACHE = 'my-cache-file.json'

  protected init(): void {
    // Initialization and transformation logic
    console.log('Transforming data...')
  }
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsx(t.p,{children:`Executes the full transformation cycle. This method is the public entry point and ensures a strict sequence of actions: data initialization followed by data writing.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new MyPropertiesTransformer(items);
transformer.to(); // Starts the process
`})}),`
`,c.jsxs(t.h3,{id:`init-abstract`,children:[c.jsx(t.code,{children:`init`}),` (abstract)`]}),`
`,c.jsx(t.p,{children:`An abstract protected method that must be implemented by subclasses. The primary data processing logic should be centered within this method.`}),`
`,c.jsxs(t.h3,{id:`write-protected`,children:[c.jsx(t.code,{children:`write`}),` (protected)`]}),`
`,c.jsxs(t.p,{children:[`Writes the current state of property items (`,c.jsx(t.code,{children:`PropertiesItems`}),`) to a file defined by the `,c.jsx(t.code,{children:`FILE_CACHE`}),` path.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(t.h3,{id:`file_cache-abstract`,children:[c.jsx(t.code,{children:`FILE_CACHE`}),` (abstract)`]}),`
`,c.jsx(t.p,{children:`An abstract property defining the file path where the transformation results will be saved. It must be overridden in every concrete subclass.`}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`creating-a-custom-transformer`,children:`Creating a Custom Transformer`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`export class PropertiesToCustom extends PropertiesToAbstract {
  protected readonly FILE_CACHE = 'custom-tokens.json'

  protected init(): void {
    // Example of data modification before writing
    forEach(this.items, (item) => {
      item.myData = 'processed'
    })
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};