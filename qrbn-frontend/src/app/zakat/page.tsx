"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { KaabaIcon, MosqueIcon } from '@/components/icons/islamic-icons'
import { useRouter } from 'next/navigation'

export default function ZakatPage() {
  const [zakatType, setZakatType] = useState<'maal' | 'fitrah' | null>(null)
  const [wealth, setWealth] = useState('')
  const [calculatedZakat, setCalculatedZakat] = useState(0)
  const [currentStep, setCurrentStep] = useState(1)
  const router = useRouter()

  const calculateZakat = () => {
    if (zakatType === 'maal') {
      const wealthAmount = parseFloat(wealth)
      if (wealthAmount >= 85) { // Nisab threshold (approx. 85g gold)
        setCalculatedZakat(wealthAmount * 0.025)
      } else {
        setCalculatedZakat(0)
      }
    } else if (zakatType === 'fitrah') {
      setCalculatedZakat(50) // Example amount for Zakat Fitrah
    }
    setCurrentStep(2)
  }

  const handlePayment = () => {
    // TODO: Integrate with smart contract payment
    setCurrentStep(3)
  }

  return (
    <div className="min-h-screen bg-background geometric-pattern">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 md:p-8 border-b border-primary/20">
        <div className="flex items-center space-x-3">
          <MosqueIcon className="text-accent" size={32} />
          <h1 className="text-2xl font-bold text-gradient">QRBN.app</h1>
        </div>
        <Button variant="ghost" onClick={() => router.push('/')}>← Back to Home</Button>
      </nav>

      <div className="container mx-auto px-6 py-12">
        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${currentStep >= 1 ? 'bg-accent text-accent-foreground' : 'bg-primary/20'}`}>
              1
            </div>
            <div className={`w-12 h-1 ${currentStep >= 2 ? 'bg-accent' : 'bg-primary/20'}`}></div>
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${currentStep >= 2 ? 'bg-accent text-accent-foreground' : 'bg-primary/20'}`}>
              2
            </div>
            <div className={`w-12 h-1 ${currentStep >= 3 ? 'bg-accent' : 'bg-primary/20'}`}></div>
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${currentStep >= 3 ? 'bg-accent text-accent-foreground' : 'bg-primary/20'}`}>
              3
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {currentStep === 1 && (
            <div className="space-y-8">
              <div className="text-center">
                <KaabaIcon className="mx-auto mb-4 text-accent" size={64} />
                <h2 className="text-3xl font-bold text-gradient mb-4">Calculate Your Zakat</h2>
                <p className="text-muted-foreground">Choose the type of Zakat you wish to calculate and pay</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card 
                  className={`cursor-pointer transition-all ${zakatType === 'maal' ? 'ring-2 ring-accent' : ''}`}
                  onClick={() => setZakatType('maal')}
                >
                  <CardHeader>
                    <CardTitle className="text-xl">Zakat Maal</CardTitle>
                    <CardDescription>2.5% of your wealth (savings, gold, investments)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-sm text-muted-foreground">
                        <p>• Minimum threshold (Nisab): ~$3,500</p>
                        <p>• Rate: 2.5% of total wealth</p>
                        <p>• Due: Annually on lunar calendar</p>
                      </div>
                      {zakatType === 'maal' && (
                        <div>
                          <label className="block text-sm font-medium mb-2">Your Total Wealth (USD)</label>
                          <Input
                            type="number"
                            value={wealth}
                            onChange={(e) => setWealth(e.target.value)}
                            placeholder="Enter your total wealth"
                          />
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-all ${zakatType === 'fitrah' ? 'ring-2 ring-accent' : ''}`}
                  onClick={() => setZakatType('fitrah')}
                >
                  <CardHeader>
                    <CardTitle className="text-xl">Zakat Fitrah</CardTitle>
                    <CardDescription>Fixed amount per person for Eid al-Fitr</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-sm text-muted-foreground">
                        <p>• Amount: ~$15 per person</p>
                        <p>• Due: Before Eid al-Fitr prayer</p>
                        <p>• Purpose: Purify fasting</p>
                      </div>
                      {zakatType === 'fitrah' && (
                        <div>
                          <label className="block text-sm font-medium mb-2">Number of People</label>
                          <Input
                            type="number"
                            value={wealth}
                            onChange={(e) => setWealth(e.target.value)}
                            placeholder="Enter number of people"
                            min="1"
                          />
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {zakatType && (
                <div className="text-center">
                  <Button onClick={calculateZakat} size="lg">
                    Calculate Zakat Amount
                  </Button>
                </div>
              )}
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gradient mb-4">Your Zakat Calculation</h2>
                <div className="bg-card-glow rounded-lg p-8 max-w-md mx-auto">
                  <div className="text-4xl font-bold text-accent mb-2">${calculatedZakat}</div>
                  <div className="text-muted-foreground">
                    {zakatType === 'maal' ? 'Zakat Maal Amount' : 'Zakat Fitrah Amount'}
                  </div>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Impact Areas</CardTitle>
                  <CardDescription>Your Zakat will support these priority areas</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                      <div className="text-2xl mb-2">🏠</div>
                      <div className="font-semibold">Orphan Care</div>
                      <div className="text-sm text-muted-foreground">40%</div>
                    </div>
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                      <div className="text-2xl mb-2">🏥</div>
                      <div className="font-semibold">Refugee Aid</div>
                      <div className="text-sm text-muted-foreground">35%</div>
                    </div>
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                      <div className="text-2xl mb-2">🍲</div>
                      <div className="font-semibold">Local Poverty</div>
                      <div className="text-sm text-muted-foreground">25%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-primary/5 rounded-lg p-6">
                <h3 className="font-semibold mb-2 flex items-center">
                  <div className="w-6 h-6 bg-accent rounded-full mr-2 flex items-center justify-center">
                    <div className="w-3 h-3 bg-accent-foreground rounded-full"></div>
                  </div>
                  Shariah Council Verified
                </h3>
                <p className="text-sm text-muted-foreground">
                  This calculation and distribution method has been verified by our Shariah Advisory Council 
                  to ensure full compliance with Islamic principles.
                </p>
              </div>

              <div className="text-center">
                <Button onClick={handlePayment} size="lg" variant="gold">
                  Proceed to Payment
                </Button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="text-center space-y-8">
              <div className="mx-auto w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-accent-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              
              <h2 className="text-3xl font-bold text-gradient">Zakat Payment Successful!</h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                Your Zakat of ${calculatedZakat} has been recorded on the blockchain. 
                An NFT certificate will be minted to your wallet as proof of your contribution.
              </p>

              <Card className="max-w-md mx-auto">
                <CardHeader>
                  <CardTitle className="text-center">What happens next?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">1</div>
                    <span className="text-sm">Smart contract processes payment</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">2</div>
                    <span className="text-sm">Funds distributed to verified recipients</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">3</div>
                    <span className="text-sm">NFT certificate minted to your wallet</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">4</div>
                    <span className="text-sm">Impact report shared with community</span>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-4 justify-center">
                <Button variant="outline">View Transaction</Button>
                <Button onClick={() => router.push('/dashboard')}>Go to Dashboard</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
