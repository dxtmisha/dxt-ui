import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-nitro/Classes/CmsNitroBasePathAbstract - Base Path Configuration Abstract Class`}),`
`,c.jsx(n.h1,{id:`cmsnitrobasepathabstract-class`,children:`CmsNitroBasePathAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro`}),` that centralizes `,c.jsx(n.code,{children:`basePath`}),` and `,c.jsx(n.code,{children:`displayBasePath`}),` normalization and storage for Nitro CMS builders and Vite plugins (such as `,c.jsx(n.code,{children:`CmsNitroRouter`}),` and `,c.jsx(n.code,{children:`CmsUiNitroVitePlugin`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single Source of Normalization`}),` — delegates `,c.jsx(n.code,{children:`basePath`}),` cleanup (`,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, blank strings, duplicate slashes, trailing slashes) to `,c.jsx(n.code,{children:`resolveCmsBasePath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Route & Display Separation`}),` — stores `,c.jsx(n.code,{children:`basePath`}),` (`,c.jsx(n.code,{children:`''`}),` for root `,c.jsx(n.code,{children:`'/'`}),` so `,c.jsx(n.code,{children:"`${basePath}/**`"}),` avoids double slashes) alongside `,c.jsx(n.code,{children:`displayBasePath`}),` (`,c.jsx(n.code,{children:`'/'`}),` for root `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Immutable Instance State`}),` — exposes `,c.jsx(n.code,{children:`protected readonly`}),` fields for subclasses and read-only getters without mutating caller options.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new Subclass(options?: CmsNitroBasePathConfig)
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroBasePathConfig`}),` — Configuration object with an optional `,c.jsx(n.code,{children:`basePath`}),` prefix (`,c.jsx(n.code,{children:`basePath?: string | null`}),`, defaults to `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBasePath(): string`}),` — Returns the normalized base URL path prefix used for route registration and mounting (`,c.jsx(n.code,{children:`''`}),` when configured as `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDisplayBasePath(): string`}),` — Returns the display base URL path (`,c.jsx(n.code,{children:`'/'`}),` when configured as `,c.jsx(n.code,{children:`'/'`}),`, otherwise identical to `,c.jsx(n.code,{children:`getBasePath()`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroBasePathAbstract } from '@dxtmisha/cms-nitro'

class CustomCmsPlugin extends CmsNitroBasePathAbstract {
  getCatchAllRoute(): string {
    return \`\${this.basePath}/**\`
  }
}

const plugin = new CustomCmsPlugin({ basePath: 'v1/cms/' })
plugin.getBasePath() // '/v1/cms'
plugin.getDisplayBasePath() // '/v1/cms'
plugin.getCatchAllRoute() // '/v1/cms/**'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};