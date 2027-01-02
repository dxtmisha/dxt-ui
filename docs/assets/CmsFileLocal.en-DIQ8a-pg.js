import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsFileLocal - Local Filesystem File Provider`}),`
`,c.jsx(t.h1,{id:`cmsfilelocal-class`,children:`CmsFileLocal Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsFileLocal`}),` class extends `,c.jsx(t.code,{children:`CmsFileAbstract`}),` to implement a `,c.jsx(t.code,{children:`CmsFileProvider`}),` storing uploaded binary/media files in `,c.jsx(t.strong,{children:`local filesystem folders and files`}),` via lazy-loaded Node.js `,c.jsx(t.code,{children:`node:fs/promises`}),` and `,c.jsx(t.code,{children:`node:path`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero External Dependencies`}),` — lazily imports built-in `,c.jsx(t.code,{children:`node:fs/promises`}),` and `,c.jsx(t.code,{children:`node:path`}),`, allowing `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` to be imported safely in non-Node runtimes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Atomic File Writes & Nested Folders`}),` — creates group/prefix folders recursively and writes binary bytes atomically via unique temporary files + `,c.jsx(t.code,{children:`rename()`}),`, cleaning up `,c.jsx(t.code,{children:`.tmp`}),` files on failure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strict Path-Traversal & Prefix Containment`}),` — validates containment within `,c.jsx(t.code,{children:`directory`}),`, blocks POSIX/Windows traversal segments and NUL bytes in `,c.jsx(t.code,{children:`resolveSafePath()`}),`, and inherits strict `,c.jsx(t.code,{children:`prefix`}),` isolation from `,c.jsx(t.code,{children:`CmsFileAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Public URL Support`}),` — optionally maps stored keys to public URLs via `,c.jsx(t.code,{children:`publicUrl`}),` (e.g. `,c.jsx(t.code,{children:`'/uploads'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(t.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly directory: string`}),` — Trimmed root directory path where folders and uploaded files are stored.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected modulesPromise?: Promise<LocalFileModules>`}),` — Cached dynamic import promise for `,c.jsx(t.code,{children:`node:fs/promises`}),` and `,c.jsx(t.code,{children:`node:path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeSequence: number`}),` — Monotonic per-instance counter guaranteeing unique `,c.jsx(t.code,{children:`.tmp`}),` filenames during concurrent atomic writes.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h4,{id:`new-cmsfilelocal`,children:c.jsx(t.code,{children:`new CmsFileLocal`})}),`
`,c.jsxs(t.p,{children:[`Initializes the local filesystem file provider and validates `,c.jsx(t.code,{children:`options.directory`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileLocalOptions`}),` — Root directory path, optional `,c.jsx(t.code,{children:`prefix`}),`, and optional `,c.jsx(t.code,{children:`publicUrl`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsFileLocal`}),` — Configured local file storage provider instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileLocal, initCmsApi } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileLocal({
  directory: './.cms-files',
  prefix: 'media',
  publicUrl: '/uploads'
})

await initCmsApi({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.h3,{id:`public-interface-inherited-from-cmsfileabstract`,children:[`Public Interface (Inherited from `,c.jsx(t.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — Resolves a stored file key to a `,c.jsx(t.code,{children:`publicUrl`}),`-prefixed URL or normalized key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — Atomically saves a binary/media file to disk and returns its stored key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — Deletes a file from disk, ignoring `,c.jsx(t.code,{children:`ENOENT`}),` / `,c.jsx(t.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — Returns bound `,c.jsx(t.code,{children:`{ add, remove, get }`}),` callbacks for `,c.jsx(t.code,{children:`CmsFile.init()`}),` or `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — Extends base 404 detection with Node.js filesystem codes `,c.jsx(t.code,{children:`ENOENT`}),` and `,c.jsx(t.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getModules(): Promise<LocalFileModules>`}),` — Lazily imports and caches `,c.jsx(t.code,{children:`node:fs/promises`}),` and `,c.jsx(t.code,{children:`node:path`}),` via `,c.jsx(t.code,{children:`loadSdk()`}),`, clearing the cache on rejection.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — Deletes the resolved file via `,c.jsx(t.code,{children:`fs.unlink()`}),`, ignoring missing-file errors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveSafePath(path: NodePathModule, relativeKey: string): string`}),` — Resolves a relative file key strictly inside `,c.jsx(t.code,{children:`this.directory`}),`, rejecting NUL bytes and POSIX/Windows traversal escapes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array): Promise<void>`}),` — Recursively creates parent folders and atomically writes `,c.jsx(t.code,{children:`bytes`}),` via `,c.jsx(t.code,{children:`.tmp`}),` + `,c.jsx(t.code,{children:`rename()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsfilelocaloptions`,children:`CmsFileLocalOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`directory: string`}),` — Root directory path where folders and uploaded files are stored (required, non-empty).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — Optional subfolder prefix isolating files inside shared directories.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`publicUrl?: string`}),` — Optional public base URL used by `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileLocal`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};