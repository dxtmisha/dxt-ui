import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/media/# About the Library`}),`
`,c.jsx(n.h1,{id:`dxtmishamedia`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`,rel:`nofollow`,children:`@dxtmisha/media`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/media`}),` is a lightweight, zero-dependency media resource and dataset package for the DXT UI design system and modern web applications. It delivers comprehensive file format classification, social network metadata, country flag vectors, and ISO 3166-1 geographic datasets in a modular, tree-shakeable structure.`]}),`
`,c.jsx(n.h2,{id:`installation`,children:`Installation`}),`
`,c.jsx(n.p,{children:`Install the package via npm:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/media
`})}),`
`,c.jsx(n.h2,{id:`why-this-library`,children:`Why this library?`}),`
`,c.jsx(n.p,{children:`Modern web applications frequently handle files, social profiles, and international user data (phone codes, country pickers, flag icons). Maintaining separate asset folders, hardcoding MIME types, or manually managing SVG sets across multiple projects leads to inconsistency and code duplication.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/media`}),` consolidates these assets and utilities into a unified, high-performance library:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero external runtime dependencies`}),` — pure data, optimized SVGs, and lightweight TypeScript classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tree-shakeable subpath exports`}),` — import only the files, flags, or social icons you need without bundling unused assets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Framework-agnostic & SSR-safe`}),` — works seamlessly with Vue 3, Nuxt, React, Vite, Node.js, and vanilla TypeScript.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`core-capabilities`,children:`Core Capabilities`}),`
`,c.jsx(n.h3,{id:`1-file-classification--vector-icons`,children:`1. File Classification & Vector Icons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`MediaFile`})}),` — parses URLs, file paths, file extensions, and browser `,c.jsx(n.code,{children:`File`}),` objects. Extracts clean base names, determines extensions, classifies files into high-level categories (images, videos, documents, archives), and resolves vector SVG icons.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`MediaFiles`})}),` — static metadata registry providing catalog lookups across 85+ file extensions, MIME type matching, and category-level neutral icons.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`MediaFileIcon`})}),` — centralized registry for adding custom SVG icons and overriding default file icons globally.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`fileIcons`}),` & `,c.jsx(n.code,{children:`registerFileIcons`})]}),` — access the full vector catalog dictionary via `,c.jsx(n.code,{children:`fileIcons`}),` or register all default icons into `,c.jsx(n.code,{children:`MediaFileIcon`}),` in one call via `,c.jsx(n.code,{children:`registerFileIcons`}),` from `,c.jsx(n.code,{children:`@dxtmisha/media/files`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-social-networks--profile-urls`,children:`2. Social Networks & Profile URLs`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`MediaSocial`})}),` — configuration and profile URL generation for 35+ global and regional social networks (GitHub, Telegram, LinkedIn, X, WeChat, Zalo, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`URL & Handle Helpers`}),` — canonical URL construction (`,c.jsx(n.code,{children:`getUrl`}),`) and safe username extraction (`,c.jsx(n.code,{children:`getValue`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`socialIcons`}),` & `,c.jsx(n.code,{children:`registerSocialIcons`})]}),` — access the complete brand vector dictionary via `,c.jsx(n.code,{children:`socialIcons`}),` or initialize the `,c.jsx(n.code,{children:`MediaSocial`}),` registry with all platforms via `,c.jsx(n.code,{children:`registerSocialIcons`}),` from `,c.jsx(n.code,{children:`@dxtmisha/media/socials`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-country-flags--geographic-datasets`,children:`3. Country Flags & Geographic Datasets`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`250+ Country Flags`}),` — individual vector SVG flags for all ISO 3166-1 alpha-2 territories via `,c.jsx(n.code,{children:`@dxtmisha/media/flags`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`High-Performance WebP Sprite`}),` — combined raster sprite (`,c.jsx(n.code,{children:`flags.webp`}),`) and accompanying CSS styles (`,c.jsx(n.code,{children:`style.css`}),`) for minimal network overhead in high-density flag lists.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Geographical Metadata (`,c.jsx(n.code,{children:`geo.json`}),`)`]}),` — country names, ISO alpha-2/alpha-3 codes, international dial codes, phone input masks, and timezones.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`subpath-exports`,children:`Subpath Exports`}),`
`,c.jsx(n.p,{children:`The package provides organized subpath exports to optimize bundle sizes:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Primary library entry point (classes, catalogs, geo data)
import { MediaFile, MediaFiles, MediaSocial, geo } from '@dxtmisha/media'

// File icons dictionary & registration
import { fileIcons, registerFileIcons } from '@dxtmisha/media/files'

// Direct country flag SVGs
import { UsSvg, VnSvg, DeSvg } from '@dxtmisha/media/flags'

// Social network icons dictionary & registration
import { socialIcons, registerSocialIcons } from '@dxtmisha/media/socials'
`})}),`
`,c.jsx(n.h2,{id:`principles`,children:`Principles`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Dependencies`}),` — completely self-contained with no third-party runtime overhead.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strict Typing`}),` — exhaustive TypeScript declarations, enums (`,c.jsx(n.code,{children:`MediaFileCategory`}),`, `,c.jsx(n.code,{children:`MediaFileGroup`}),`, `,c.jsx(n.code,{children:`InputSocialType`}),`), and interfaces.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Performance First`}),` — supports granular imports to ensure only required assets enter your production bundle.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Ready`}),` — isomorphic design runs predictably in client and server environments.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};