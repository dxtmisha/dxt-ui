import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/config/Classes/FileSystem - Filesystem Path Orchestrator`}),`
`,c.jsx(n.h1,{id:`filesystem-class`,children:`FileSystem Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FileSystem`}),` class is a comprehensive static utility designed to orchestrate all filesystem-related tasks across the toolchain. It provides a platform-agnostic interface for path manipulation, synchronized IO, gzip compression, and recursive directory management, ensuring consistent file discovery and data persistence across operating systems.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Normalization`}),` — Automatically resolves OS-specific path separators and joins `,c.jsx(n.code,{children:`string | readonly string[]`}),` segments into standardized strings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Traversal`}),` — Provides specialized methods for deep exploration of directory structures with optional `,c.jsx(n.code,{children:`index.ts`}),` shortcutting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Synchronized IO & Compression`}),` — Handles file reading (JSON/Text), writing with automatic directory synthesis, and gzip/gunzip streaming.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Metadata Discovery`}),` — Retrieves file timestamps and `,c.jsx(n.code,{children:`fs.Stats`}),` metadata for cache invalidation logic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Operations`}),` — Includes built-in checks for entry existence, type (file vs directory), and module status.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`As a static class, `,c.jsx(n.code,{children:`FileSystem`}),` is self-initializing and ready for use upon import.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FileSystem } from '@dxtmisha/config'

// Check if a configuration exists
if (FileSystem.is('design.config.json')) {
  const config = FileSystem.readFile('design.config.json')
}

// Join paths safely (supports readonly tuples)
const fullPath = FileSystem.joinPath(['src', 'tokens', 'colors.json'] as const)
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`filesystempath`,children:c.jsx(n.code,{children:`FileSystemPath`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string | readonly string[]`}),` — A path string or readonly array of path segments.`]}),`
`,c.jsx(n.h3,{id:`filesystemvaluet--unknown`,children:c.jsx(n.code,{children:`FileSystemValue<T = unknown>`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string | Record<string, T> | Buffer`}),` — Supported data types for writing files.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`verification--system`,children:`Verification & System`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(path: FileSystemPath): boolean`}),` — Synchronously checks for the existence of a file or directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDir(path: FileSystemPath): boolean`}),` — Determines if the specified path points to a directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModule(): boolean`}),` — Determines if the package is connected as an external `,c.jsx(n.code,{children:`node_modules`}),` module.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRoot(): string`}),` — Returns the current root directory path (`,c.jsx(n.code,{children:`process.cwd()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stat(path: FileSystemPath): Stats | undefined`}),` — Returns `,c.jsx(n.code,{children:`fs.Stats`}),` information for the file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTime(path: FileSystemPath): string | undefined`}),` — Returns the last modified timestamp in standard format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUrl(path: FileSystemPath): string`}),` — Converts the path to an absolute `,c.jsx(n.code,{children:`file://`}),` URL for dynamic ESM imports.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`path-management`,children:`Path Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`joinPath(path: FileSystemPath): string`}),` — Joins path segments into a normalized OS path string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`joinPathByName(path: FileSystemPath, name: string, extension?: string): string`}),` — Joins directory path with a kebab-cased filename and extension (default `,c.jsx(n.code,{children:`'json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFileName(name: string, extension?: string): string`}),` — Formats a filename in kebab-case with the given extension.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPathDir(path: FileSystemPath): string`}),` — Returns the directory path, stripping any filename.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPathFile(path: FileSystemPath, name: string, extension?: string): string[]`}),` — Returns an array of path segments ending with the formatted filename.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`splitForDir(path: FileSystemPath): string[]`}),` — Splits a directory path into individual segments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parse(path: FileSystemPath): ParsedPath`}),` — Parses a path into its constituent components (`,c.jsx(n.code,{children:`root`}),`, `,c.jsx(n.code,{children:`dir`}),`, `,c.jsx(n.code,{children:`base`}),`, `,c.jsx(n.code,{children:`ext`}),`, `,c.jsx(n.code,{children:`name`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sep(): string`}),` — Returns the OS directory separator symbol.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toSep(path: string): string`}),` — Replaces `,c.jsx(n.code,{children:`/`}),` separators with the current OS separator.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`directory-traversal`,children:`Directory Traversal`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDir(path: FileSystemPath): string[]`}),` — Reads entries in a directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirRecursive(path: FileSystemPath): string[]`}),` — Recursively collects all file paths in a directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirRecursiveWithIndex(path: FileSystemPath): string[]`}),` — Recursively collects file paths, stopping at `,c.jsx(n.code,{children:`index.ts`}),` when present in a subdirectory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirOnlyRecursive(path: FileSystemPath): string[]`}),` — Recursively collects directory paths only.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirAndFileRecursive(path: FileSystemPath, fullPath?: FileSystemPath, isIndex?: boolean): string[]`}),` — Recursively collects both directory and file paths.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`file-io-compression--mutations`,children:`File IO, Compression & Mutations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readFile<R>(path: FileSystemPath): R | undefined`}),` — Reads and parses a file (JSON or raw text), returning `,c.jsx(n.code,{children:`undefined`}),` on missing or unreadable files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readFileOnly(path: FileSystemPath): string | undefined`}),` — Reads raw text content without parsing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createDir(path: FileSystemPath): void`}),` — Synchronously creates missing directories along the path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write<T extends FileSystemValue>(path: FileSystemPath, name: string, value: T, extension?: string): void`}),` — Writes data to a named file, creating parent directories and formatting objects as JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`writeByPath<T extends FileSystemValue>(path: FileSystemPath, value: T, transform?: boolean): void`}),` — Writes string, JSON object, or `,c.jsx(n.code,{children:`Buffer`}),` to the exact path with LF line-ending normalization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`writeGzip(path: FileSystemPath, value: string | Buffer, level?: number): void`}),` — Compresses content with gzip and writes to disk.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`copy(path: FileSystemPath, pathsSrc: FileSystemPath): void`}),` — Copies a file from `,c.jsx(n.code,{children:`pathsSrc`}),` to `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`copyGunzip(path: FileSystemPath, pathsSrc: FileSystemPath): void`}),` — Decompresses a gzip file from `,c.jsx(n.code,{children:`pathsSrc`}),` and writes to `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeDir(path: FileSystemPath): void`}),` — Recursively removes a directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeFile(path: FileSystemPath): void`}),` — Deletes a file if it exists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rename(path: FileSystemPath, newPath: FileSystemPath): void`}),` — Renames or moves a file or directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`chmod(path: FileSystemPath, mode?: string | number): void`}),` — Changes file permissions (default `,c.jsx(n.code,{children:`0o755`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};