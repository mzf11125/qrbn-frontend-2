"use client"

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CrescentIcon, KaabaIcon, QurbanIcon, MosqueIcon, StarIcon } from '@/components/icons/islamic-icons'
import { WalletConnector } from '@/components/wallet-connector'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [isWalletConnected, setIsWalletConnected] = useState(false)
  const [showWalletModal, setShowWalletModal] = useState(false)
  const router = useRouter()

  const handleWalletChange = (wallet: any) => {
    setIsWalletConnected(wallet.isConnected)
    if (wallet.isConnected) {
      setShowWalletModal(false)
    }
  }

  const handleZakatClick = () => {
    if (isWalletConnected) {
      router.push('/zakat')
    } else {
      setShowWalletModal(true)
    }
  }

  const handleQurbanClick = () => {
    if (isWalletConnected) {
      router.push('/qurban')
    } else {
      setShowWalletModal(true)
    }
  }

  return (
    <div className="min-h-screen bg-background geometric-pattern relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <CrescentIcon 
          className="absolute top-20 right-20 text-accent/20 transform rotate-12" 
          size={120} 
        />
        <StarIcon 
          className="absolute bottom-32 left-16 text-accent/10" 
          size={80} 
        />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-5">
          <div className="w-96 h-96 border border-primary/20 rounded-full"></div>
          <div className="w-80 h-80 border border-primary/10 rounded-full absolute top-8 left-8"></div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center p-6 md:p-8">
        <div className="flex items-center space-x-3">
          <MosqueIcon className="text-accent" size={32} />
          <h1 className="text-2xl font-bold text-gradient">QRBN.app</h1>
        </div>
        <Button 
          variant={isWalletConnected ? "gold" : "outline"}
          onClick={() => setShowWalletModal(true)}
        >
          {isWalletConnected ? "Wallet Connected" : "Connect Wallet"}
        </Button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 container mx-auto px-6 py-12 md:py-20">
        <div className="text-center space-y-8 mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-gradient leading-tight">
            Transparent Islamic Finance
            <br />
            <span className="text-foreground">for the Digital Age</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Join the future of Zakat and Qurban donations with blockchain transparency, 
            NFT proof of contribution, and DAO governance guided by Islamic principles.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>Blockchain Transparent</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>NFT Certificates</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>Shariah Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>DAO Governance</span>
            </div>
          </div>
        </div>

        {/* Choice Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="group hover:scale-105 transition-all duration-300 cursor-pointer" onClick={handleZakatClick}>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-4 bg-primary/20 rounded-full w-fit">
                <KaabaIcon className="text-accent group-hover:scale-110 transition-transform" size={48} />
              </div>
              <CardTitle className="text-3xl text-gradient">🕋 Zakat</CardTitle>
              <CardDescription className="text-lg">
                Fulfill your religious obligation with complete transparency
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Zakat Maal</span>
                  <span className="text-accent">2.5% of wealth</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Zakat Fitrah</span>
                  <span className="text-accent">Per person</span>
                </div>
              </div>
              <Button className="w-full" disabled={!isWalletConnected}>
                Calculate & Donate Zakat
              </Button>
            </CardContent>
          </Card>

          <Card className="group hover:scale-105 transition-all duration-300 cursor-pointer" onClick={handleQurbanClick}>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-4 bg-primary/20 rounded-full w-fit">
                <QurbanIcon className="text-accent group-hover:scale-110 transition-transform" size={48} />
              </div>
              <CardTitle className="text-3xl text-gradient">🐐 Qurban</CardTitle>
              <CardDescription className="text-lg">
                Share in the blessing of Qurban with verified distribution
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Goat (Full)</span>
                  <span className="text-accent">1 person</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Cow (1/7 share)</span>
                  <span className="text-accent">Up to 7 people</span>
                </div>
              </div>
              <Button className="w-full" disabled={!isWalletConnected}>
                Choose Your Qurban
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Features Section */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold mb-8 text-gradient">Why Choose QRBN.app?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                <div className="w-6 h-6 bg-accent rounded-full"></div>
              </div>
              <h4 className="font-semibold">Complete Transparency</h4>
              <p className="text-sm text-muted-foreground">
                Track your donation from contribution to distribution with blockchain verification
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                <div className="w-6 h-6 bg-accent rounded-full"></div>
              </div>
              <h4 className="font-semibold">NFT Certificates</h4>
              <p className="text-sm text-muted-foreground">
                Receive unique NFT proof of your Islamic charitable contributions
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                <div className="w-6 h-6 bg-accent rounded-full"></div>
              </div>
              <h4 className="font-semibold">DAO Governance</h4>
              <p className="text-sm text-muted-foreground">
                Participate in community decisions guided by Shariah Council oversight
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Wallet Connection Modal */}
      {showWalletModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="relative">
            <Button
              variant="ghost"
              onClick={() => setShowWalletModal(false)}
              className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border border-primary z-10"
            >
              ×
            </Button>
            <WalletConnector onWalletChange={handleWalletChange} />
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-10 mt-20 border-t border-primary/20 py-8">
        <div className="container mx-auto px-6 text-center">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <MosqueIcon className="text-accent" size={20} />
            <span className="text-sm text-muted-foreground">
              Built with Islamic principles • Shariah Compliant • Community Governed
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2025 QRBN.app - Transparent Islamic Finance for the Digital Ummah
          </p>
        </div>
      </footer>
    </div>
  )
}
