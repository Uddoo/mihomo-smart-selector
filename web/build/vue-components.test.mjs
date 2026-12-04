import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { parse } from 'vue/compiler-sfc'

const source = new URL('../src/', import.meta.url)

test('Vue components with scripts use TypeScript and script setup', async () => {
  const files = await readdir(source, { recursive: true, withFileTypes: true })
  const problems = []
  for (const file of files) {
    if (!file.isFile() || !file.name.endsWith('.vue')) continue

    const filename = path.join(file.parentPath, file.name)
    const relative = path.relative(fileURLToPath(source), filename)
    const { descriptor, errors } = parse(await readFile(filename, 'utf8'), { filename })
    for (const error of errors) problems.push(`${relative}: ${error}`)

    const { script, scriptSetup } = descriptor
    if (script && !scriptSetup) problems.push(`${relative}: expected <script setup lang="ts">`)
    if ((script && script.lang !== 'ts') || (scriptSetup && scriptSetup.lang !== 'ts')) {
      problems.push(`${relative}: component scripts must use TypeScript`)
    }
  }
  assert.deepEqual(problems.sort(), [])
})
