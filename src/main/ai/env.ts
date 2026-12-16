import { isAbsolute } from 'node:path'
import { accessSync, constants, fstatSync, openSync, readSync, closeSync } from 'node:fs'

// The TOTAL_AI_MOCK switch (WP 5.1): the scripted MockProvider instead of the network provider.
// Honoured only together with TOTAL_DATA_DIR (a scratch data root, never ~/Documents/total) and
// never in a packaged build — the same rule as the insecure test cipher (services/secrets.ts).
// isPackaged null = Electron-as-Node (the dbtest runner), treated as unpackaged.
export function aiMockAllowed(env: { TOTAL_DATA_DIR?: string; TOTAL_AI_MOCK?: string }, isPackaged: boolean | null): boolean {
  if (isPackaged === true) return false
  return !!env.TOTAL_DATA_DIR && env.TOTAL_AI_MOCK === '1'
}
export const CODEX_UNAVAILABLE = 'Codex is available only in a local Total development session configured for Codex.'

export function codexExecutable(): string | null {
  const { TOTAL_CODEX_BIN: bin, TOTAL_DATA_DIR: dataDir } = process.env
  if (process.platform !== 'darwin' || !process.defaultApp || !bin || !isAbsolute(bin) || !dataDir || !isAbsolute(dataDir)) return null
  try {
    accessSync(bin, constants.X_OK)
    const fd = openSync(bin, constants.O_RDONLY | constants.O_NONBLOCK)
    try {
      // The isolated subprocess has no Node on its PATH. Accept native Mach-O binaries only.
      const magic = Buffer.alloc(4)
      if (!fstatSync(fd).isFile() || readSync(fd, magic) !== magic.length) return null
      return [0xcafebabe, 0xcafebabf, 0xfeedfacf, 0xcffaedfe].includes(magic.readUInt32BE()) ? bin : null
    } finally {
      closeSync(fd)
    }
  } catch {
    return null
  }
}
