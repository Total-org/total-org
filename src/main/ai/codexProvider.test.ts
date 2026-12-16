import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { watch } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CodexProvider } from './codexProvider'
import { AiAbortError, type ChatRequest } from './types'

const REQUEST: ChatRequest = {
  model: 'gpt-5.2-codex', instructions: 'Use the Total tools for amounts.',
  input: [{ type: 'message', role: 'user', content: 'Check the trial balance.' }],
  tools: [{ name: 'trial_balance', description: 'Look up the trial balance.', parameters: { type: 'object' } }]
}

// Use the production subprocess transport and a scripted local server. The provider and this
// executable fixture use the macOS development path. No Codex installation or login is needed.
describe.skipIf(process.platform !== 'darwin')('Codex App Server provider', () => {
  let folder: string

  beforeEach(async () => {
    folder = await mkdtemp(join(tmpdir(), 'total-codex-test-'))
    await writeFile(join(folder, 'auth.json'), 'fixture')
    vi.stubEnv('CODEX_HOME', folder)
  })

  afterEach(async () => {
    vi.unstubAllEnvs()
    await rm(folder, { recursive: true, force: true })
  })

  async function provider({ mcp = false, tool = 'trial_balance', wait = false } = {}): Promise<CodexProvider> {
    const bin = join(folder, 'codex-test')
    // The fake deliberately asks for an approval request. It only returns the answer if Total refuses.
    await writeFile(bin, `#!${process.execPath}
const assert = require('node:assert/strict')
const readline = require('node:readline')
const send = (m) => process.stdout.write(JSON.stringify(m) + '\\n')
const notify = (method, params) => send({method, params: {threadId: 'demo', ...params}})
const model = (id, inputModalities) => ({model: id, hidden: false, inputModalities})
const answer = ${JSON.stringify(JSON.stringify({ answer: '', toolCalls: [{ name: tool, argumentsJson: '{"asOn":"2026-12-16"}' }] }))};
let final = answer
readline.createInterface({input: process.stdin}).on('line', (line) => {
  const {id, method, params, error} = JSON.parse(line)
  const reply = (result) => send({id, result})
  switch (method) {
    case 'initialize': reply({userAgent: 'total/0.177.4 test'}); break
    case 'account/read': reply({account: {type: 'chatgpt'}}); break
    case 'config/read': reply({config: {model_provider: 'openai', web_search: 'disabled', mcp_servers: ${mcp ? '{ unexpected: {} }' : '{}'}}}); break
    case 'model/list':
      reply(params.cursor
        ? {data: [model('text-only', ['text'])], nextCursor: null}
        : {data: [model('gpt-5.2-codex', ['text']), model('image-only', ['image'])], nextCursor: 'next'})
      break
    case 'thread/start':
      assert.deepEqual(params.environments, [])
      assert.equal(params.ephemeral, true)
      assert.equal(params.allowProviderModelFallback, false)
      reply({thread: {id: 'demo', ephemeral: true}, approvalPolicy: 'never', sandbox: {type: 'readOnly', networkAccess: false},
             instructionSources: [], modelProvider: 'openai', model: params.model})
      break
    case 'turn/start':
      assert.deepEqual(params.environments, [])
      assert.equal(params.serviceTierForTurn, 'default')
      assert.equal(JSON.parse(params.input[0].text)[0].content, 'Check the trial balance.')
      if (!params.outputSchema.properties.toolCalls) final = '{"answer":"text extraction"}'
      reply({turn: {id: 'turn'}})
      if (${wait}) {
        require('node:fs').writeFileSync(${JSON.stringify(join(folder, 'started'))}, '')
        break
      }
      send({id: 'approval', method: 'item/permissions/requestApproval', params: {threadId: 'demo'}})
      break
    case undefined:
      assert.equal(id, 'approval')
      assert.equal(error.code, -32601)
      notify('item/completed', {item: {type: 'agentMessage', phase: 'final_answer', text: final}})
      notify('thread/tokenUsage/updated', {tokenUsage: {total: {inputTokens: 120, cachedInputTokens: 50, outputTokens: 20, reasoningOutputTokens: 4}}})
      notify('turn/completed', {turn: {status: 'completed'}})
      break
  }
})
`, { mode: 0o700 })
    return new CodexProvider(bin)
  }

  it('lists text models and returns structured tool requests to Total', async () => {
    const codex = await provider()
    expect(await codex.models()).toEqual(['gpt-5.2-codex', 'text-only'])
    await expect(codex.chat(REQUEST)).resolves.toMatchObject({
      finish: 'tool_calls', model: 'gpt-5.2-codex',
      toolCalls: [{ callId: 'codex_demo_0', name: 'trial_balance', arguments: '{"asOn":"2026-12-16"}' }],
      usage: { inputTokens: 120, cachedTokens: 50, outputTokens: 20, reasoningTokens: 4 }
    })
    await expect(codex.chat({ ...REQUEST, tools: [], responseFormat: { name: 'text', schema: { properties: { answer: { type: 'string' } } } } }))
      .resolves.toMatchObject({ text: '{"answer":"text extraction"}', finish: 'stop' })
  })

  it('rejects tools outside the offered list and configurations that expose MCP', async () => {
    const codex = await provider({ tool: 'shell_command' })
    await expect(codex.chat(REQUEST)).rejects.toThrow(/tool request that Total could not use/)
    const unsafe = await provider({ mcp: true })
    await expect(unsafe.chat(REQUEST)).rejects.toThrow(/could not be isolated/)
  })

  it('rejects an image before launching Codex and honours cancellation', async () => {
    const absent = new CodexProvider(join(folder, 'missing'))
    const photo: ChatRequest = {
      ...REQUEST, input: [{ type: 'message', role: 'user', content: 'Read it', attachments: [{ kind: 'image', mime: 'image/png', base64: 'eA==' }] }]
    }
    await expect(absent.chat(photo)).rejects.toThrow(/can’t read photos/)
    const stop = new AbortController()
    stop.abort()
    await expect(absent.chat({ ...REQUEST, signal: stop.signal })).rejects.toBeInstanceOf(AiAbortError)
  })

  it('stops a Codex subprocess that is waiting for its turn to finish', async () => {
    const codex = await provider({ wait: true })
    const stop = new AbortController()
    const watcher = watch(folder, { encoding: 'utf8' }, (_event, filename) => {
      if (filename === 'started') stop.abort()
    })
    try {
      await expect(codex.chat({ ...REQUEST, signal: stop.signal })).rejects.toBeInstanceOf(AiAbortError)
    } finally {
      watcher.close()
    }
  })
})
