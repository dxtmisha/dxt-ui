# @dxtmisha/zip

[![npm version](https://badge.fury.io/js/@dxtmisha%2Fzip.svg)](https://www.npmjs.com/package/@dxtmisha/zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)

`@dxtmisha/zip` is a lightweight, zero-compression-dependency utility library for creating and managing ZIP archives in both browser and Node.js environments. Powered by a built-in synchronous `ZipEncoder` (CRC-32 + RFC 1951 raw DEFLATE + STORE fallback), it provides a clean, object-oriented API for handling compressed data.

## Why this library?

Working with ZIP files in JavaScript often involves dealing with complex binary structures or bloated third-party libraries. Projects frequently need to generate reports, export collections of assets, or package data for download on the fly.

`@dxtmisha/zip` simplifies this by providing a dedicated `Zip` class and a standalone `ZipEncoder` class that handle UTF-8 encoding, compression, buffer management, and browser-side downloads with minimal overhead.

## What does it do?

For **archive management** — a straightforward `Zip` class to manage the lifecycle of a ZIP file. Add files, remove them if needed, set compression options, and track whether the archive actually contains any data before processing.

For **binary ZIP encoding** — a modular architecture composed of `ZipEncoder` (orchestrator), `ZipChecksum` (IEEE 802.3 CRC-32), `ZipDeflate` (synchronous RFC 1951 raw DEFLATE for `level: 1..9` with automatic STORE fallback), and `ZipWriter` (MS-DOS timestamps, UTF-8 headers, central directory, and archive comments).

For **browser integration** — built-in support for DOM environments. The `save()` method automatically handles Blob creation, Object URL generation, and the hidden link click to trigger a native browser download, revoking the temporary URL afterwards to prevent memory leaks.

For **data handling** — automatic text and binary normalization. Strings are encoded to `Uint8Array` via `TextEncoder`, while `Uint8Array`, `ArrayBuffer`, and `ArrayBufferView` inputs are accepted directly.

## Installation

```bash
npm install @dxtmisha/zip
```

## Quick Start

```typescript
import { Zip } from '@dxtmisha/zip'

// Create a new archive
const zip = new Zip('project-export.zip')

// Add files
zip.addFile('config.json', JSON.stringify({ version: '1.0' }))
zip.addFile('assets/logo.png', imageBuffer)

// Check state
if (zip.is()) {
  // Save/Download in browser
  zip.save()

  // Or get the buffer for manual processing (e.g., upload to server)
  const buffer = zip.get()
}

// Manage content
zip.removeFile('config.json')
```

## Direct Encoding with `ZipEncoder`

```typescript
import { ZipEncoder } from '@dxtmisha/zip'

const encoder = new ZipEncoder({ level: 6 })
const archive = encoder.encode({
  'hello.txt': new TextEncoder().encode('Hello ZIP!')
})
```

## Principles

- **Zero External Compression Dependencies** — self-contained TypeScript ZIP + DEFLATE encoder.
- **Developer Experience** — fluent API with method chaining and intuitive naming.
- **TypeScript-first** — strict type safety for all methods and options with zero `any`.
- **Lightweight** — focused on doing one thing (ZIP archive creation) cleanly and fast.

## Documentation

Full API reference, examples, and guides:

**[📖 https://dxtmisha.github.io/dxt-ui/](https://dxtmisha.github.io/dxt-ui/)**

## License

[MIT](LICENSE)
