import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { FileSystem, type FileSystemPath } from '../FileSystem'
import requireFs from 'node:fs'
import requirePath from 'node:path'
import requireZlib from 'node:zlib'

describe('FileSystem', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Path manipulation and metadata', () => {
    it('joins path segments including readonly tuples with normalized separators', () => {
      const tuplePath = ['src', 'components', 'button.ts'] as const
      const joined = FileSystem.joinPath(tuplePath)
      expect(joined).toContain('button.ts')
      expect(joined).not.toContain('//')
      expectTypeOf(FileSystem.joinPath(tuplePath)).toEqualTypeOf<string>()
    })

    it('generates filename with kebab-case and extension, and handles empty extension', () => {
      expect(FileSystem.getFileName('myComponent', 'json')).toBe('my-component.json')
      expect(FileSystem.getFileName('index', 'ts')).toBe('index.ts')
      expect(FileSystem.getFileName('Dockerfile', '')).toBe('Dockerfile')

      const path = FileSystem.joinPathByName(['src', 'data'], 'config', 'json')
      expect(path).toContain('config.json')
      expect(FileSystem.getPathFile(['src'], 'testItem', 'ts')).toEqual(['src', 'test-item.ts'])
    })

    it('resolves directory paths, splits segments, parses paths, and converts separators', () => {
      vi.spyOn(requireFs, 'existsSync').mockReturnValue(false)

      expect(FileSystem.getPathDir('src/components')).toBe(requirePath.join('src', 'components'))
      expect(FileSystem.getPathDir('src/components/Button.ts')).toBe(requirePath.join('src', 'components'))
      expect(FileSystem.splitForDir('src/components/Button.ts')).toEqual(['src', 'components'])
      expect(FileSystem.parse('src/components/Button.ts').name).toBe('Button')

      vi.spyOn(FileSystem, 'sep').mockReturnValue('\\')
      expect(FileSystem.toSep('a/b/c')).toBe('a\\b\\c')
    })

    it('exposes root, module flag, stat, getTime, and toUrl', () => {
      expect(typeof FileSystem.getRoot()).toBe('string')
      expect(typeof FileSystem.isModule()).toBe('boolean')

      vi.spyOn(requireFs, 'existsSync').mockReturnValue(true)
      vi.spyOn(requireFs, 'statSync').mockReturnValue({
        mtimeMs: 1700000000000,
        isDirectory: () => false
      } as unknown as requireFs.Stats)

      expect(FileSystem.stat('package.json')?.mtimeMs).toBe(1700000000000)
      expect(typeof FileSystem.getTime('package.json')).toBe('string')

      const url = FileSystem.toUrl(['src', 'components', 'wikiData.ts'])
      expect(url).toMatch(/^file:\/\/\/.+src\/components\/wikiData\.ts$/)
    })
  })

  describe('Existence checks and directory traversal', () => {
    it('checks existence of files with is() and isDir()', () => {
      vi.spyOn(requireFs, 'existsSync').mockReturnValue(true)
      vi.spyOn(requireFs, 'statSync').mockReturnValue({
        isDirectory: () => true
      } as unknown as requireFs.Stats)

      expect(FileSystem.is('src')).toBe(true)
      expect(FileSystem.isDir('src')).toBe(true)
    })

    it('reads directories recursively, only directories, and with index.ts shortcut', () => {
      vi.spyOn(requireFs, 'existsSync').mockImplementation((target) => {
        const value = String(target)
        return value === 'root'
          || value === requirePath.join('root', 'group')
          || value === requirePath.join('root', 'group', 'index.ts')
          || value === requirePath.join('root', 'group', 'nested.ts')
      })
      vi.spyOn(requireFs, 'statSync').mockImplementation(target => ({
        isDirectory: () => String(target) === 'root' || String(target) === requirePath.join('root', 'group')
      }) as unknown as requireFs.Stats)
      vi.spyOn(requireFs, 'readdirSync').mockImplementation((target) => {
        if (String(target) === 'root') {
          return ['group'] as unknown as ReturnType<typeof requireFs.readdirSync>
        }
        if (String(target) === requirePath.join('root', 'group')) {
          return ['index.ts', 'nested.ts'] as unknown as ReturnType<typeof requireFs.readdirSync>
        }
        return [] as unknown as ReturnType<typeof requireFs.readdirSync>
      })

      expect(FileSystem.readDir('root')).toEqual(['group'])
      expect(FileSystem.readDirRecursiveWithIndex('root')).toEqual([
        requirePath.join('group', 'index.ts')
      ])
    })
  })

  describe('Reading, writing, compression, and filesystem mutations', () => {
    it('reads JSON and text files safely and returns undefined on missing or erroring files', () => {
      vi.spyOn(requireFs, 'existsSync').mockReturnValue(true)
      vi.spyOn(requireFs, 'readFileSync').mockReturnValue('{"version":"1.0.0"}')

      const json = FileSystem.readFile<{ version: string }>('package.json')
      expect(json?.version).toBe('1.0.0')

      const text = FileSystem.readFileOnly('package.json')
      expect(text).toBe('{"version":"1.0.0"}')

      vi.spyOn(requireFs, 'readFileSync').mockImplementation(() => {
        throw new Error('EACCES')
      })
      expect(FileSystem.readFile('package.json')).toBeUndefined()
      expect(FileSystem.readFileOnly('package.json')).toBeUndefined()

      vi.spyOn(requireFs, 'existsSync').mockReturnValue(false)
      expect(FileSystem.readFile('missing.json')).toBeUndefined()
      expect(FileSystem.readFileOnly('missing.json')).toBeUndefined()
    })

    it('writes text, JSON, and Buffer values via write and writeByPath', () => {
      vi.spyOn(requireFs, 'existsSync').mockReturnValue(true)
      vi.spyOn(requireFs, 'statSync').mockReturnValue({
        isDirectory: () => true
      } as unknown as requireFs.Stats)
      const writeSpy = vi.spyOn(requireFs, 'writeFileSync').mockImplementation(() => {})

      FileSystem.write('dist', 'manifest', { ok: true }, 'json')
      expect(writeSpy).toHaveBeenCalledWith(
        expect.stringContaining('manifest.json'),
        JSON.stringify({ ok: true }, null, 2)
      )

      FileSystem.writeByPath('dist/output.txt', 'Hello World', false)
      expect(writeSpy).toHaveBeenCalledWith(
        expect.stringContaining('output.txt'),
        'Hello World'
      )

      FileSystem.writeByPath('dist/eol.txt', 'line1\r\nline2\r\n', false)
      expect(writeSpy).toHaveBeenCalledWith(
        expect.stringContaining('eol.txt'),
        'line1\nline2\n'
      )

      const rawBuffer = Buffer.from('binary-data')
      FileSystem.writeByPath('dist/data.bin', rawBuffer)
      expect(writeSpy).toHaveBeenCalledWith(
        expect.stringContaining('data.bin'),
        rawBuffer
      )
    })

    it('compresses with writeGzip and decompresses with copyGunzip', () => {
      vi.spyOn(requireFs, 'existsSync').mockReturnValue(true)
      vi.spyOn(requireFs, 'statSync').mockReturnValue({
        isDirectory: () => true
      } as unknown as requireFs.Stats)
      let writtenBuffer: Buffer | undefined
      vi.spyOn(requireFs, 'writeFileSync').mockImplementation((_path, data) => {
        writtenBuffer = data as Buffer
      })

      FileSystem.writeGzip('dist/test.html.gz', '<div>hello</div>\r\n')
      expect(Buffer.isBuffer(writtenBuffer)).toBe(true)
      expect(requireZlib.gunzipSync(writtenBuffer as Buffer).toString('utf8')).toBe('<div>hello</div>\n')

      vi.spyOn(requireFs, 'readFileSync').mockReturnValue(writtenBuffer as any)
      let unpackedBuffer: Buffer | undefined
      vi.spyOn(requireFs, 'writeFileSync').mockImplementation((_path, data) => {
        unpackedBuffer = data as Buffer
      })

      FileSystem.copyGunzip('out/test.html', 'dist/test.html.gz')
      expect(unpackedBuffer?.toString('utf8')).toBe('<div>hello</div>\n')
    })

    it('handles copy, createDir, removeDir, removeFile, rename, and chmod', () => {
      vi.spyOn(requireFs, 'existsSync').mockReturnValue(false)
      vi.spyOn(requireFs, 'statSync').mockReturnValue({
        isDirectory: () => true
      } as unknown as requireFs.Stats)
      const rmSpy = vi.spyOn(requireFs, 'rmSync').mockImplementation(() => {})
      const mkdirSpy = vi.spyOn(requireFs, 'mkdirSync').mockImplementation(() => undefined as any)
      const copySpy = vi.spyOn(requireFs, 'copyFileSync').mockImplementation(() => {})
      const renameSpy = vi.spyOn(requireFs, 'renameSync').mockImplementation(() => {})
      const chmodSpy = vi.spyOn(requireFs, 'chmodSync').mockImplementation(() => {})

      FileSystem.removeDir('temp-dir')
      expect(rmSpy).toHaveBeenCalledWith(expect.stringContaining('temp-dir'), { recursive: true, force: true })

      FileSystem.createDir('new-dir')
      expect(mkdirSpy).toHaveBeenCalledWith(expect.stringContaining('new-dir'))

      FileSystem.copy('dest/file.txt', 'src/file.txt')
      expect(copySpy).toHaveBeenCalledWith(
        expect.stringContaining('file.txt'),
        expect.stringContaining('file.txt')
      )

      FileSystem.rename('old.txt', 'new.txt')
      expect(renameSpy).toHaveBeenCalledWith('old.txt', 'new.txt')

      FileSystem.chmod('script.sh', 0o755)
      expect(chmodSpy).toHaveBeenCalledWith('script.sh', 0o755)

      vi.spyOn(requireFs, 'existsSync').mockReturnValue(true)
      const unlinkSpy = vi.spyOn(requireFs, 'unlinkSync').mockImplementation(() => {})
      FileSystem.removeFile('old.txt')
      expect(unlinkSpy).toHaveBeenCalledWith('old.txt')

      const pathCheck: FileSystemPath = ['a', 'b']
      expect(FileSystem.joinPath(pathCheck)).toBe(requirePath.join('a', 'b'))
    })
  })
})
