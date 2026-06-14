'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount } from 'wagmi'
import { useState, useEffect } from 'react'
import { PersonalityCard } from '@/components/PersonalityCard'
import { analyzeWallet } from '@/lib/analyzer'

export default function Home() {
  const { address, isConnected } = useAccount()
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleAnalyze = async () => {
    if (!address) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const data = await analyzeWallet(address)
      setResult(data)
    } catch (e: any) {
      console.error('Analysis error:', e)
      setError(`Error: ${e.message || 'Something went wrong. Please try again.'}`)
    } finally {
      setLoading(false)
    }
  }

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-[#00CFBE] to-[#7B61FF] bg-clip-text text-transparent mb-3">
          Mantle Mirror
        </h1>
        <p className="text-gray-400 text-lg">
          Connect your wallet. Discover your on-chain personality.
        </p>
      </div>

      <div className="mb-8">
        <ConnectButton />
      </div>

      {isConnected && !result && (
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="bg-[#00CFBE] text-black font-bold px-8 py-3 rounded-full text-lg hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? 'Analyzing your wallet...' : '✨ Reveal My DeFi Personality'}
        </button>
      )}

      {loading && (
        <div className="mt-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[#00CFBE] mx-auto mb-4"></div>
          <p className="text-gray-400">Reading your on-chain history...</p>
        </div>
      )}

      {error && (
        <p className="mt-6 text-red-400 max-w-md text-center">{error}</p>
      )}

      {result && <PersonalityCard data={result} address={address!} />}

      <p className="mt-16 text-gray-600 text-sm">
        Built on Mantle Sepolia · Powered by AI
      </p>

    </main>
  )
}