import { http, createConfig } from 'wagmi'
import { defineChain } from 'viem'
import { rainbowWallet, metaMaskWallet } from '@rainbow-me/rainbowkit/wallets'
import { connectorsForWallets } from '@rainbow-me/rainbowkit'

export const mantleSepolia = defineChain({
  id: 5003,
  name: 'Mantle Sepolia',
  nativeCurrency: {
    decimals: 18,
    name: 'MNT',
    symbol: 'MNT',
  },
  rpcUrls: {
    default: { http: ['https://rpc.sepolia.mantle.xyz'] },
  },
  blockExplorers: {
    default: { name: 'Explorer', url: 'https://explorer.sepolia.mantle.xyz' },
  },
  testnet: true,
})

const connectors = connectorsForWallets(
  [
    {
      groupName: 'Recommended',
      wallets: [metaMaskWallet, rainbowWallet],
    },
  ],
  {
    appName: 'Mantle Mirror',
    projectId: 'mantlemirror123',
  }
)

export const config = createConfig({
  chains: [mantleSepolia],
  connectors,
  transports: {
    [mantleSepolia.id]: http(),
  },
})