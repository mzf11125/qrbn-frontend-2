"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface WalletState {
  isConnected: boolean
  address: string | null
  balance: string | null
  network: string | null
}

export const useWallet = () => {
  const [wallet, setWallet] = useState<WalletState>({
    isConnected: false,
    address: null,
    balance: null,
    network: null
  })
  const [isLoading, setIsLoading] = useState(false)

  const connectWallet = async () => {
    setIsLoading(true)
    try {
      // TODO: Replace with actual Xellar/kit integration
      // This is a mock implementation
      await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate connection time
      
      setWallet({
        isConnected: true,
        address: '0x1234...abcd',
        balance: '1.25 ETH',
        network: 'Polygon'
      })
    } catch (error) {
      console.error('Wallet connection failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const disconnectWallet = () => {
    setWallet({
      isConnected: false,
      address: null,
      balance: null,
      network: null
    })
  }

  return {
    wallet,
    connectWallet,
    disconnectWallet,
    isLoading
  }
}

interface WalletConnectorProps {
  onWalletChange?: (wallet: WalletState) => void
}

export const WalletConnector = ({ onWalletChange }: WalletConnectorProps) => {
  const { wallet, connectWallet, disconnectWallet, isLoading } = useWallet()

  useEffect(() => {
    onWalletChange?.(wallet)
  }, [wallet, onWalletChange])

  if (wallet.isConnected) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <span>Wallet Connected</span>
          </CardTitle>
          <CardDescription>Ready for Islamic finance transactions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Address:</span>
              <span className="text-accent font-mono">{wallet.address}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Balance:</span>
              <span className="text-accent">{wallet.balance}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Network:</span>
              <span className="text-accent">{wallet.network}</span>
            </div>
          </div>
          <Button variant="outline" onClick={disconnectWallet} className="w-full">
            Disconnect Wallet
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Connect Your Wallet</CardTitle>
        <CardDescription>
          Connect your Web3 wallet to participate in transparent Islamic finance
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span>Secure blockchain transactions</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span>NFT certificate delivery</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span>DAO voting participation</span>
          </div>
        </div>
        
        <Button 
          onClick={connectWallet} 
          disabled={isLoading}
          className="w-full"
          variant="gold"
        >
          {isLoading ? 'Connecting...' : 'Connect with Xellar'}
        </Button>
        
        <p className="text-xs text-center text-muted-foreground">
          By connecting, you agree to our terms and Islamic finance principles
        </p>
      </CardContent>
    </Card>
  )
}
