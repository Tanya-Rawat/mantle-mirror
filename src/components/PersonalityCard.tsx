'use client'

import { useRef } from 'react'
import { toPng } from 'html-to-image'
import { Download, Share2 } from 'lucide-react'

interface Props {
  data: any
  address: string
}

export function PersonalityCard({ data, address }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)

  const shortAddress = `${address.slice(0, 6)}...${address.slice(-4)}`

  const handleDownload = async () => {
    if (!cardRef.current) return
    const png = await toPng(cardRef.current, { cacheBust: true })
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
    <div className="mb-3">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-300">{label}</span>
        <span className="text-[#00CFBE] font-bold">{value}</span>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-[#00CFBE] to-[#7B61FF] h-2 rounded-full transition-all duration-1000"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )

  return (
    <div className="mt-10 flex flex-col items-center w-full max-w-md">

      {/* The Card — this gets downloaded */}
      <div
        ref={cardRef}
        className="w-full bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-[#00CFBE33] rounded-2xl p-6"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {/* Top */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-widest">Mantle Mirror</p>
            <p className="text-gray-400 text-sm mt-1">{shortAddress}</p>
          </div>
          <div className="text-4xl">{data.emoji}</div>
        </div>

        {/* Personality Type */}
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-black bg-gradient-to-r from-[#00CFBE] to-[#7B61FF] bg-clip-text text-transparent">
            {data.personalityType}
          </h2>
          <p className="text-gray-400 mt-1 italic">"{data.tagline}"</p>
        </div>

        {/* Scores */}
        <div className="mb-6">
          <ScoreBar label="🔥 Activity" value={data.scores.activity} />
          <ScoreBar label="⚡ Risk Appetite" value={data.scores.risk} />
          <ScoreBar label="💎 Loyalty" value={data.scores.loyalty} />
          <ScoreBar label="🧠 DeFi IQ" value={data.scores.defiIQ} />
        </div>

        {/* Insight */}
        <div className="bg-gray-800 rounded-xl p-4 mb-4">
          <p className="text-gray-300 text-sm leading-relaxed">{data.insight}</p>
        </div>

        {/* Stats */}
        <div className="flex justify-between text-center">
          <div>
            <p className="text-[#00CFBE] font-bold text-lg">{data.txCount}</p>
            <p className="text-gray-500 text-xs">Transactions</p>
          </div>
          <div>
            <p className="text-[#00CFBE] font-bold text-lg">{data.balanceMNT}</p>
            <p className="text-gray-500 text-xs">MNT Balance</p>
          </div>
          <div>
            <p className="text-[#00CFBE] font-bold text-lg">Mantle</p>
            <p className="text-gray-500 text-xs">Network</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-6 w-full">
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 rounded-full transition"
        >
          <Download size={18} />
          Save Card
        </button>
        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-2 bg-[#1DA1F2] hover:opacity-90 text-white font-semibold py-3 rounded-full transition"
        >
          <Share2 size={18} />
          Share on X
        </button>
      </div>

      {/* Retry */}
      <button
        onClick={() => window.location.reload()}
        className="mt-4 text-gray-500 text-sm hover:text-gray-300 transition"
      >
        Try another wallet →
      </button>

    </div>
  )
}