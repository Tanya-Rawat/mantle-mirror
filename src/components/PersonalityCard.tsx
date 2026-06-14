'use client'

import { useRef, useEffect, useState } from 'react'
import { toPng } from 'html-to-image'
import { Download, Share2, RefreshCw } from 'lucide-react'
import confetti from 'canvas-confetti'

interface Props {
  data: any
  address: string
}

export function PersonalityCard({ data, address }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [animatedScores, setAnimatedScores] = useState({
    activity: 0,
    risk: 0,
    loyalty: 0,
    defiIQ: 0,
  })

  const shortAddress = `${address.slice(0, 6)}...${address.slice(-4)}`

  // Animate scores on mount + confetti
  useEffect(() => {
    // Confetti burst
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#00CFBE', '#7B61FF', '#ffffff'],
    })

    // Animate score bars
    const duration = 1200
    const steps = 60
    const interval = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps
      const eased = 1 - Math.pow(1 - progress, 3)

      setAnimatedScores({
        activity: Math.round(data.scores.activity * eased),
        risk: Math.round(data.scores.risk * eased),
        loyalty: Math.round(data.scores.loyalty * eased),
        defiIQ: Math.round(data.scores.defiIQ * eased),
      })

      if (step >= steps) clearInterval(timer)
    }, interval)

    return () => clearInterval(timer)
  }, [data.scores])

  const handleDownload = async () => {
    if (!cardRef.current) return
    const png = await toPng(cardRef.current, {
      cacheBust: true,
      backgroundColor: '#000000',
    })
    const link = document.createElement('a')
    link.download = 'mantle-mirror-card.png'
    link.href = png
    link.click()
  }

  const handleShare = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(data.shareText)}`
    window.open(url, '_blank')
  }

  const ScoreBar = ({ label, value }: { label: string; value: number }) => (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-300">{label}</span>
        <span className="text-[#00CFBE] font-bold">{value}</span>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-2.5">
        <div
          className="h-2.5 rounded-full"
          style={{
            width: `${value}%`,
            background: 'linear-gradient(90deg, #00CFBE, #7B61FF)',
            transition: 'width 0.05s ease-out',
          }}
        />
      </div>
    </div>
  )

  return (
    <div className="mt-10 flex flex-col items-center w-full max-w-md animate-fade-in">

      {/* Glowing Card */}
      <div
        ref={cardRef}
        className="w-full rounded-2xl p-6 relative"
        style={{
          background: 'linear-gradient(135deg, #0a0a0a 0%, #111111 100%)',
          border: '1px solid rgba(0, 207, 190, 0.3)',
          boxShadow: '0 0 30px rgba(0, 207, 190, 0.15), 0 0 60px rgba(123, 97, 255, 0.1)',
        }}
      >
        {/* Glow corner accent */}
        <div
          className="absolute top-0 right-0 w-32 h-32 rounded-bl-full opacity-10"
          style={{ background: 'radial-gradient(circle, #7B61FF, transparent)' }}
        />

        {/* Top Row */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold">Mantle Mirror</p>
            <p className="text-gray-400 text-sm mt-1 font-mono">{shortAddress}</p>
          </div>
          <div className="text-5xl">{data.emoji}</div>
        </div>

        {/* Personality Type */}
        <div className="mb-6 text-center">
          <h2
            className="text-3xl font-black"
            style={{
              background: 'linear-gradient(90deg, #00CFBE, #7B61FF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {data.personalityType}
          </h2>
          <p className="text-gray-400 mt-2 italic text-sm">"{data.tagline}"</p>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mb-5" />

        {/* Scores */}
        <div className="mb-5">
          <ScoreBar label="🔥 Activity" value={animatedScores.activity} />
          <ScoreBar label="⚡ Risk Appetite" value={animatedScores.risk} />
          <ScoreBar label="💎 Loyalty" value={animatedScores.loyalty} />
          <ScoreBar label="🧠 DeFi IQ" value={animatedScores.defiIQ} />
        </div>

        {/* Insight Box */}
        <div
          className="rounded-xl p-4 mb-5"
          style={{
            background: 'rgba(0, 207, 190, 0.05)',
            border: '1px solid rgba(0, 207, 190, 0.15)',
          }}
        >
          <p className="text-gray-300 text-sm leading-relaxed">{data.insight}</p>
        </div>

        {/* Stats Row */}
        <div className="flex justify-between text-center">
          <div>
            <p className="text-[#00CFBE] font-bold text-xl">{data.txCount}</p>
            <p className="text-gray-500 text-xs mt-1">Transactions</p>
          </div>
          <div className="border-l border-gray-800" />
          <div>
            <p className="text-[#00CFBE] font-bold text-xl">{data.balanceMNT}</p>
            <p className="text-gray-500 text-xs mt-1">MNT Balance</p>
          </div>
          <div className="border-l border-gray-800" />
          <div>
            <p className="text-[#00CFBE] font-bold text-xl">Mantle</p>
            <p className="text-gray-500 text-xs mt-1">Network</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-5 w-full">
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2 font-semibold py-3 rounded-full transition hover:opacity-80"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
        >
          <Download size={16} />
          Save Card
        </button>
        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-2 font-semibold py-3 rounded-full transition hover:opacity-80"
          style={{ background: 'linear-gradient(90deg, #00CFBE, #7B61FF)', color: 'black' }}
        >
          <Share2 size={16} />
          Share on X
        </button>
      </div>

      {/* Retry */}
      <button
        onClick={() => window.location.reload()}
        className="mt-4 text-gray-500 text-sm hover:text-gray-300 transition flex items-center gap-1"
      >
        <RefreshCw size={12} />
        Try another wallet
      </button>

    </div>
  )
}