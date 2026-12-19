import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsFileLocal - Local Filesystem File Provider`}),`
`,c.jsx(n.h1,{id:`cmsfilelocal-class`,children:`CmsFileLocal Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsFileLocal`}),` class extends `,c.jsx(n.code,{children:`CmsFileAbstract`}),` to implement a `,c.jsx(n.code,{children:`CmsFileProvider`}),` storing uploaded binary/media files in `,c.jsx(n.strong,{children:`local filesystem folders and files`}),` via lazy-loaded Node.js `,c.jsx(n.code,{children:`node:fs/promises`}),` and `,c.jsx(n.code,{children:`node:path`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero External Dependencies`}),` — lazily imports built-in `,c.jsx(n.code,{children:`node:fs/promises`}),` and `,c.jsx(n.code,{children:`node:path`}),`, allowing `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` to be imported safely in non-Node runtimes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Atomic File Writes & Nested Folders`}),` — creates group/prefix folders recursively and writes binary bytes atomically via unique temporary files + `,c.jsx(n.code,{children:`rename()`}),`, cleaning up `,c.jsx(n.code,{children:`.tmp`}),` files on failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strict Path-Traversal & Prefix Containment`}),` — validates containment within `,c.jsx(n.code,{children:`directory`}),`, blocks POSIX/Windows traversal segments and NUL bytes in `,c.jsx(n.code,{children:`resolveSafePath()`}),`, and inherits strict `,c.jsx(n.code,{children:`prefix`}),` isolation from `,c.jsx(n.code,{children:`CmsFileAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Public URL Support`}),` — optionally maps stored keys to public URLs via `,c.jsx(n.code,{children:`publicUrl`}),` (e.g. `,c.jsx(n.code,{children:`'/uploads'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(n.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly directory: string`}),` — Trimmed root directory path where folders and uploaded files are stored.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected modulesPromise?: Promise<LocalFileModules>`}),` — Cached dynamic import promise for `,c.jsx(n.code,{children:`node:fs/promises`}),` and `,c.jsx(n.code,{children:`node:path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeSequence: number`}),` — Monotonic per-instance counter guaranteeing unique `,c.jsx(n.code,{children:`.tmp`}),` filenames during concurrent atomic writes.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h4,{id:`new-cmsfilelocal`,children:c.jsx(n.code,{children:`new CmsFileLocal`})}),`
`,c.jsxs(n.p,{children:[`Initializes the local filesystem file provider and validates `,c.jsx(n.code,{children:`options.directory`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileLocalOptions`}),` — Root directory path, optional `,c.jsx(n.code,{children:`prefix`}),`, and optional `,c.jsx(n.code,{children:`publicUrl`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsFileLocal`}),` — Configured local file storage provider instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileLocal, initCms } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileLocal({
  directory: './.cms-files',
  prefix: 'media',
  publicUrl: '/uploads'
})

await initCms({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.h3,{id:`public-interface-inherited-from-cmsfileabstract`,children:[`Public Interface (Inherited from `,c.jsx(n.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — Resolves a stored file key to a `,c.jsx(n.code,{children:`publicUrl`}),`-prefixed URL or normalized key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — Atomically saves a binary/media file to disk and returns its stored key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — Deletes a file from disk, ignoring `,c.jsx(n.code,{children:`ENOENT`}),` / `,c.jsx(n.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — Returns bound `,c.jsx(n.code,{children:`{ add, remove, get }`}),` callbacks for `,c.jsx(n.code,{children:`CmsFile.init()`}),` or `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — Extends base 404 detection with Node.js filesystem codes `,c.jsx(n.code,{children:`ENOENT`}),` and `,c.jsx(n.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getModules(): Promise<LocalFileModules>`}),` — Lazily imports and caches `,c.jsx(n.code,{children:`node:fs/promises`}),` and `,c.jsx(n.code,{children:`node:path`}),` via `,c.jsx(n.code,{children:`loadSdk()`}),`, clearing the cache on rejection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — Deletes the resolved file via `,c.jsx(n.code,{children:`fs.unlink()`}),`, ignoring missing-file errors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveSafePath(path: NodePathModule, relativeKey: string): string`}),` — Resolves a relative file key strictly inside `,c.jsx(n.code,{children:`this.directory`}),`, rejecting NUL bytes and POSIX/Windows traversal escapes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array): Promise<void>`}),` — Recursively creates parent folders and atomically writes `,c.jsx(n.code,{children:`bytes`}),` via `,c.jsx(n.code,{children:`.tmp`}),` + `,c.jsx(n.code,{children:`rename()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsfilelocaloptions`,children:`CmsFileLocalOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`directory: string`}),` — Root directory path where folders and uploaded files are stored (required, non-empty).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — Optional subfolder prefix isolating files inside shared directories.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`publicUrl?: string`}),` — Optional public base URL used by `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileLocal`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};