export type ExchangeView = "trade" | "markets" | "portfolio" | "risk"

export interface FintechTradingDeskTemplateProps {
  workspaceName?: string
  className?: string
}

export interface MarketConfig {
  id: string
  base: string
  category: "Layer 1" | "Layer 2"
  title: string
  markPrice: number
  changePct: number
  high24h: number
  low24h: number
  volume24h: string
  openInterest: string
  fundingRate: string
  asks: Array<{ price: number; size: number; pct: number }>
  bids: Array<{ price: number; size: number; pct: number }>
}

export interface OpenPosition {
  id: string
  symbol: string
  side: "LONG" | "SHORT"
  marginMode: "Isolated" | "Cross"
  leverage: number
  sizeUsdt: number
  entryPrice: number
  tp?: number
  sl?: number
}

export interface OpenOrder {
  id: string
  symbol: string
  side: "LONG" | "SHORT"
  type: "Limit"
  price: number
  sizeUsdt: number
  leverage: number
  createdAt: string
}

export interface TradeFill {
  id: string
  symbol: string
  side: "LONG" | "SHORT"
  price: number
  sizeUsdt: number
  time: string
  note: string
}

export interface WalletTransfer {
  id: string
  type: "Deposit" | "Withdraw"
  asset: string
  amount: number
  time: string
  status: "Settled"
}

export interface DeskApiKey {
  id: string
  label: string
  key: string
  permission: "Read + Trade" | "Read Only"
  ipWhitelist: string
}
