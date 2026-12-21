import assert from "node:assert/strict"
import test from "node:test"

import { DOCS_WARMUP_CONFIG, WarmupRunError, renderWarmupSummary, runWarmup } from "../scripts/warm-deployment-domains.mjs"
import { SITE_URL } from "../site.config.mjs"

const logger = { log() {}, warn() {}, error() {} }
// Fixed names keep the retry tests independent of the real deployment domains.
const config = { domains: ["first.example.test", "second.example.test"], maxAttempts: 3, retryDelayMs: 5, timeoutMs: 1000 }
const [first, second] = config.domains
const urlOf = (domain) => `https://${domain}/`

void test("warmup always targets the site domain from site.config.mjs", () => {
  assert.ok(DOCS_WARMUP_CONFIG.domains.includes(new URL(SITE_URL).host))
  assert.ok(DOCS_WARMUP_CONFIG.domains.every((domain) => domain.length > 0))
})

void test("warmup retries a transient failure and summarizes both domains", async () => {
  const calls = []
  const waits = []
  let firstCall = true
  const fetchImpl = async (url) => {
    calls.push(String(url))
    if (String(url) === urlOf(first) && firstCall) {
      firstCall = false
      return new Response("warming", { status: 503 })
    }
    return new Response("ok", { status: 200 })
  }

  const result = await runWarmup({ config, fetchImpl, wait: async (ms) => waits.push(ms), logger })

  assert.equal(result.successCount, 2)
  assert.equal(result.failureCount, 0)
  assert.equal(result.domainResults[0].retriesUsed, 1)
  assert.deepEqual(waits, [config.retryDelayMs])
  assert.deepEqual(calls, [urlOf(first), urlOf(first), urlOf(second)])
  const summary = renderWarmupSummary(result)
  assert.match(summary, new RegExp(`\`${first.replaceAll(".", "\\.")}\``, "u"))
  assert.match(summary, new RegExp(`\`${second.replaceAll(".", "\\.")}\``, "u"))
})

void test("warmup fails after exhausting retries and names the failing domain", async () => {
  const fetchImpl = async (url) => (String(url) === urlOf(first) ? new Response("bad gateway", { status: 502 }) : new Response("ok", { status: 200 }))

  await assert.rejects(runWarmup({ config, fetchImpl, wait: async () => {}, logger }), (error) => {
    assert.ok(error instanceof WarmupRunError)
    assert.equal(error.result.failureCount, 1)
    assert.equal(error.result.domainResults[0].attempts.length, config.maxAttempts)
    assert.match(error.message, new RegExp(first.replaceAll(".", "\\."), "u"))
    return true
  })
})
