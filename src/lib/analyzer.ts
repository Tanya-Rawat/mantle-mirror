const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY
const MANTLE_RPC = 'https://rpc.sepolia.mantle.xyz'

async function getWalletData(address: string) {
  const txCountRes = await fetch(MANTLE_RPC, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      method: 'eth_getTransactionCount',
      params: [address, 'latest'],
      id: 1,
    }),
  })
  const txCountData = await txCountRes.json()
  const txCount = parseInt(txCountData.result, 16)

  const balanceRes = await fetch(MANTLE_RPC, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      method: 'eth_getBalance',
      params: [address, 'latest'],
      id: 2,
    }),
  })
  const balanceData = await balanceRes.json()
  const balanceWei = parseInt(balanceData.result, 16)
  const balanceMNT = (balanceWei / 1e18).toFixed(4)

  return { txCount, balanceMNT }
}

async function getPersonalityFromGemini(address: string, txCount: number, balanceMNT: string) {
  const prompt = `You are a fun, witty DeFi personality analyzer. Based on this Mantle wallet data, generate a personality profile.

Wallet: ${address}
Transaction Count: ${txCount}
MNT Balance: ${balanceMNT}

Respond ONLY with a valid JSON object. No markdown, no backticks, no explanation. Just raw JSON like this:
{
  "personalityType": "The Explorer",
  "emoji": "🧭",
  "tagline": "Always first, never last",
  "scores": {
    "activity": 72,
    "risk": 65,
    "loyalty": 80,
    "defiIQ": 70
  },
  "insight": "You explore new protocols before anyone else. Your wallet shows curiosity and boldness in equal measure.",
  "shareText": "I just discovered I'm The Explorer on Mantle Mirror 🧭 What's your on-chain personality? #MantleAIHackathon #MantleMirror"
}`

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 500,
    }),
  })

  const data = await res.json()
  console.log('Groq raw response:', JSON.stringify(data, null, 2))

  if (!data.choices || !data.choices[0]) {
    throw new Error(`Groq error: ${data.error?.message || 'No response'}`)
  }

  const text = data.choices[0].message.content
  console.log('Groq text:', text)

  const clean = text.replace(/```json|```/g, '').trim()

  try {
    return JSON.parse(clean)
  } catch (e) {
    console.error('JSON parse error:', clean)
    throw new Error('Failed to parse response as JSON')
  }
}

export async function analyzeWallet(address: string) {
  const { txCount, balanceMNT } = await getWalletData(address)
  console.log('Wallet data:', { txCount, balanceMNT })
  const personality = await getPersonalityFromGemini(address, txCount, balanceMNT)
  return { ...personality, txCount, balanceMNT }
}