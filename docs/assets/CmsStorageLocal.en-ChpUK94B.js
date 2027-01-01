import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsStorageLocal - Local Filesystem Storage Provider`}),`
`,c.jsx(t.h1,{id:`cmsstoragelocal-class`,children:`CmsStorageLocal Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsStorageLocal`}),` class extends `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` to implement a `,c.jsx(t.code,{children:`CmsStorageProvider`}),` backed by the `,c.jsx(t.strong,{children:`local filesystem`}),` (files and folders) using lazy-loaded Node.js `,c.jsx(t.code,{children:`node:fs/promises`}),` and `,c.jsx(t.code,{children:`node:path`}),` modules. Each entry is persisted atomically as a UTF-8 JSON file (`,c.jsx(t.code,{children:`{ value, expiresAt? }`}),`) inside nested folders organized by prefix and logical group.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero External Dependencies`}),` — uses built-in Node.js `,c.jsx(t.code,{children:`node:fs/promises`}),` and `,c.jsx(t.code,{children:`node:path`}),` loaded lazily via `,c.jsx(t.code,{children:`loadSdk()`}),`, avoiding module-level failures in non-Node runtimes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Atomic File Writes & Folder Organization`}),` — creates nested directories automatically (`,c.jsx(t.code,{children:`<directory>/<prefix>/g/<group>/<key>.json`}),` or `,c.jsx(t.code,{children:`<directory>/<prefix>/root/<key>.json`}),`) and writes via temporary file + `,c.jsx(t.code,{children:`rename()`}),` to prevent corrupted reads under concurrency.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strict Path-Traversal Containment`}),` — enforces `,c.jsx(t.code,{children:`resolveSafePath()`}),` containment inside the configured root `,c.jsx(t.code,{children:`directory`}),` in addition to `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` segment encoding.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Clearing`}),` — `,c.jsx(t.code,{children:`clear(group)`}),` removes only that group's folder, `,c.jsx(t.code,{children:`clear()`}),` with a `,c.jsx(t.code,{children:`prefix`}),` removes only the prefix folder, and `,c.jsx(t.code,{children:`clear()`}),` without a `,c.jsx(t.code,{children:`prefix`}),` removes only `,c.jsx(t.code,{children:`g/`}),` and `,c.jsx(t.code,{children:`root/`}),` while preserving unrelated files in `,c.jsx(t.code,{children:`directory`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(t.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly directory: string`}),` — Trimmed root directory path validated via `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected modulesPromise?: Promise<LocalStorageModules>`}),` — Cached dynamic import promise for `,c.jsx(t.code,{children:`node:fs/promises`}),` and `,c.jsx(t.code,{children:`node:path`}),` (automatically reset on load failure).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeSequence: number`}),` — Monotonic per-instance counter ensuring unique temporary file names during atomic writes.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h4,{id:`new-cmsstoragelocal`,children:c.jsx(t.code,{children:`new CmsStorageLocal`})}),`
`,c.jsxs(t.p,{children:[`Initializes the local filesystem storage provider and validates that `,c.jsx(t.code,{children:`options.directory`}),` is a non-empty string.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsStorageLocalOptions`}),` — Root directory path and optional key prefix.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsStorageLocal`}),` — Configured local filesystem storage provider instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorageLocal, initCmsApi } from '@dxtmisha/cms-api'

const storage = new CmsStorageLocal({
  directory: './.cms-storage',
  prefix: 'cms-cache'
})

await initCmsApi({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.h3,{id:`public-interface-inherited-from-cmsstorageabstract`,children:[`Public Interface (Inherited from `,c.jsx(t.code,{children:`CmsStorageAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T = unknown>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Reads and parses a non-expired JSON file from disk, lazily deleting expired files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T = unknown>(key: unknown, value: T, ttlMs?: number | null, group?: string | null): Promise<void>`}),` — Atomically serializes and writes a JSON file with optional TTL, creating parent folders recursively.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(key?: unknown, group?: string | null): Promise<void>`}),` — Deletes a JSON file by key and optional group, ignoring missing files (`,c.jsx(t.code,{children:`ENOENT`}),` / `,c.jsx(t.code,{children:`ENOTDIR`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(group?: string | null): Promise<void>`}),` — Recursively removes the target group folder, prefix folder, or `,c.jsx(t.code,{children:`g/`}),` and `,c.jsx(t.code,{children:`root/`}),` storage folders.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — Returns bound `,c.jsx(t.code,{children:`{ get, set, remove, clear }`}),` callbacks for `,c.jsx(t.code,{children:`CmsStorage.init()`}),` or `,c.jsx(t.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-implementation-methods`,children:`Protected Implementation Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — Extends base missing-resource detection with Node.js `,c.jsx(t.code,{children:`ENOENT`}),` and `,c.jsx(t.code,{children:`ENOTDIR`}),` error codes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getModules(): Promise<LocalStorageModules>`}),` — Lazily imports and caches `,c.jsx(t.code,{children:`node:fs/promises`}),` and `,c.jsx(t.code,{children:`node:path`}),` via `,c.jsx(t.code,{children:`loadSdk()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected clearByPrefix(prefix: string): Promise<void>`}),` — Recursively deletes the folder for `,c.jsx(t.code,{children:`prefix`}),`, or both `,c.jsx(t.code,{children:`g/`}),` and `,c.jsx(t.code,{children:`root/`}),` when `,c.jsx(t.code,{children:`prefix`}),` is empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteRaw(storageKey: string): Promise<void>`}),` — Removes a JSON file via `,c.jsx(t.code,{children:`fs.unlink()`}),`, ignoring missing file errors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readRaw(storageKey: string): Promise<string | undefined>`}),` — Reads a UTF-8 JSON file via `,c.jsx(t.code,{children:`fs.readFile()`}),`, returning `,c.jsx(t.code,{children:`undefined`}),` when missing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveSafePath(path: NodePathModule, relativeKey: string): string`}),` — Resolves a storage key or prefix to an absolute path strictly contained inside `,c.jsx(t.code,{children:`directory`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeRaw(storageKey: string, payload: string): Promise<void>`}),` — Atomically writes `,c.jsx(t.code,{children:`payload`}),` via a unique temporary file and `,c.jsx(t.code,{children:`fs.rename()`}),`, cleaning up the temporary file on failure.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsstoragelocaloptions`,children:`CmsStorageLocalOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`directory: string`}),` — Root directory path where storage folders and JSON files are persisted (required, non-empty).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — Optional subfolder prefix isolating stored entries inside a shared root directory.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};