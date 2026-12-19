# @dxtmisha/config

[![npm version](https://badge.fury.io/js/@dxtmisha%2Fconfig.svg)](https://www.npmjs.com/package/@dxtmisha/config)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)

`@dxtmisha/config` is a lightweight Node.js utility library for local file system operations, gzip compression, cross-platform path normalization, and layered `design.config.json` configuration management within the DXT UI ecosystem.

## Why this library?

Build scripts, code generators, and CLI tools repeatedly need safe recursive directory traversal, JSON/text reading and writing, gzip artifact handling, and hierarchical project configuration loading with local overrides.

`@dxtmisha/config` centralizes these primitives into two focused, strongly typed classes (`FileSystem` and `PropertiesConfig`) so tooling packages share consistent path resolution, configuration inheritance, and file I/O behavior without duplicating Node.js boilerplate.

## What does it do?

For **file system operations (`FileSystem`)** — provides synchronous helpers for checking paths, creating directories, reading/writing JSON and raw files, copying/renaming/removing entries, gzip compression/decompression, recursive directory scanning, and resolving absolute `file://` URLs for dynamic ESM imports.

For **layered configuration (`PropertiesConfig`)** — locates and loads `design.config.json` upward from the working directory, merges inherited parent configurations and local overrides, and exposes typed accessors for project names, output directories, separators, tokens, and AI generation settings.

## Installation

```bash
npm install @dxtmisha/config
```

## Quick Start

```typescript
import { FileSystem, PropertiesConfig } from '@dxtmisha/config'

// Check and read JSON/files safely
if (FileSystem.is('package.json')) {
  const manifest = FileSystem.readFile<{ name: string }>('package.json')
  console.log(manifest?.name)
}

// List files recursively
const files = FileSystem.readDirRecursive('src')

// Load layered design.config.json settings
const projectName = PropertiesConfig.getProjectName()
```

## Principles

- **Zero Duplication** — shared, battle-tested file I/O and path normalization across all DXT UI CLI and build tools.
- **Cross-Platform Paths** — consistent path joining and separator normalization across macOS, Linux, and Windows.
- **Layered Configuration** — automatic upward config discovery with inheritance and local override support.
- **TypeScript-First** — strict TypeScript declarations and AI-indexed type documentation (`ai-types.md`).

## Documentation

Full API reference, examples, and guides:

**[📖 https://dxtmisha.github.io/dxt-ui/](https://dxtmisha.github.io/dxt-ui/)**

## License

[MIT](LICENSE)
