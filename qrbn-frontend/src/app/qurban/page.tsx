"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { QurbanIcon, MosqueIcon } from '@/components/icons/islamic-icons'
import { useRouter } from 'next/navigation'

type QurbanType = 'goat' | 'cow' | null
type AnimalOption = {
  id: string
  name: string
  price: number
  description: string
  shares: number
  availableShares: number
}

export default function QurbanPage() {
  const [qurbanType, setQurbanType] = useState<QurbanType>(null)
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalOption | null>(null)
  const [currentStep, setCurrentStep] = useState(1)
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'partial' | 'complete'>('pending')
  const router = useRouter()

  const goatOptions: AnimalOption[] = [
    {
      id: 'goat-1',
      name: 'Premium Goat - Kambing Etawa',
      price: 350,
      description: 'High-quality local breed, 2+ years old',
      shares: 1,
      availableShares: 1
    },
    {
      id: 'goat-2',
      name: 'Standard Goat - Kambing Lokal',
      price: 250,
      description: 'Healthy local goat, Shariah compliant',
      shares: 1,
      availableShares: 1
    }
  ]

  const cowOptions: AnimalOption[] = [
    {
      id: 'cow-1',
      name: 'Premium Cow - Sapi Brahman',
      price: 500,
      description: 'Large breed cow, shared among 7 people',
      shares: 7,
      availableShares: 3
    },
    {
      id: 'cow-2',
      name: 'Standard Cow - Sapi Lokal',
      price: 400,
      description: 'Local breed cow, excellent for Qurban',
      shares: 7,
      availableShares: 5
    }
  ]

  const handleAnimalSelect = (animal: AnimalOption) => {
    setSelectedAnimal(animal)
    setCurrentStep(2)
  }

  const handlePayment = () => {
    // Simulate payment process
    setPaymentStatus('partial')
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

        <div className="max-w-6xl mx-auto">
          {currentStep === 1 && (
            <div className="space-y-8">
              <div className="text-center">
                <QurbanIcon className="mx-auto mb-4 text-accent" size={64} />
                <h2 className="text-3xl font-bold text-gradient mb-4">Choose Your Qurban</h2>
                <p className="text-muted-foreground">Select the type of animal for your Qurban sacrifice</p>
              </div>

              {/* Qurban Type Selection */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Card 
                  className={`cursor-pointer transition-all ${qurbanType === 'goat' ? 'ring-2 ring-accent' : ''}`}
                  onClick={() => setQurbanType('goat')}
                >
                  <CardHeader className="text-center">
                    <div className="text-4xl mb-2">🐐</div>
                    <CardTitle>Goat (Kambing)</CardTitle>
                    <CardDescription>Individual sacrifice - 1 person</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>• Full ownership of sacrifice</p>
                      <p>• Age: Minimum 1 year</p>
                      <p>• Weight: 15-25 kg average</p>
                      <p>• Distribution: Local community</p>
                    </div>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-all ${qurbanType === 'cow' ? 'ring-2 ring-accent' : ''}`}
                  onClick={() => setQurbanType('cow')}
                >
                  <CardHeader className="text-center">
                    <div className="text-4xl mb-2">🐄</div>
                    <CardTitle>Cow (Sapi)</CardTitle>
                    <CardDescription>Shared sacrifice - Up to 7 people</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>• Shared with other participants</p>
                      <p>• Age: Minimum 2 years</p>
                      <p>• Weight: 200-400 kg average</p>
                      <p>• Distribution: Wider community reach</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Animal Selection */}
              {qurbanType && (
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-center">
                    Available {qurbanType === 'goat' ? 'Goats' : 'Cows'}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {(qurbanType === 'goat' ? goatOptions : cowOptions).map((animal) => (
                      <Card key={animal.id} className="cursor-pointer hover:scale-105 transition-all">
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle className="text-lg">{animal.name}</CardTitle>
                              <CardDescription>{animal.description}</CardDescription>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-accent">${animal.price}</div>
                              <div className="text-xs text-muted-foreground">
                                {animal.shares > 1 ? `Per share (1/${animal.shares})` : 'Complete'}
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {animal.shares > 1 && (
                              <div className="flex justify-between text-sm">
                                <span>Available Shares:</span>
                                <span className="text-accent">{animal.availableShares}/{animal.shares}</span>
                              </div>
                            )}
                            <div className="bg-primary/10 p-3 rounded-md text-sm">
                              <div className="flex items-center space-x-2 mb-2">
                                <div className="w-4 h-4 bg-accent rounded-full"></div>
                                <span className="font-semibold">Shariah Compliant</span>
                              </div>
                              <p className="text-muted-foreground text-xs">
                                Verified by our Shariah Council for proper age, health, and sacrifice conditions.
                              </p>
                            </div>
                            <Button 
                              className="w-full" 
                              onClick={() => handleAnimalSelect(animal)}
                              disabled={animal.availableShares === 0}
                            >
                              {animal.availableShares === 0 ? 'Fully Booked' : 'Select This Animal'}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {currentStep === 2 && selectedAnimal && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gradient mb-4">Confirm Your Selection</h2>
                <Card className="max-w-md mx-auto">
                  <CardHeader>
                    <CardTitle>{selectedAnimal.name}</CardTitle>
                    <CardDescription>{selectedAnimal.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Price:</span>
                        <span className="font-semibold text-accent">${selectedAnimal.price}</span>
                      </div>
                      {selectedAnimal.shares > 1 && (
                        <div className="flex justify-between">
                          <span>Share:</span>
                          <span>1/{selectedAnimal.shares}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Qurban Process Timeline</CardTitle>
                  <CardDescription>What to expect after your payment</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">1</div>
                      <div>
                        <div className="font-semibold">Payment Confirmation</div>
                        <div className="text-sm text-muted-foreground">Smart contract secures your contribution</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">2</div>
                      <div>
                        <div className="font-semibold">Animal Preparation</div>
                        <div className="text-sm text-muted-foreground">During Eid al-Adha (10-13 Dhul Hijjah)</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">3</div>
                      <div>
                        <div className="font-semibold">Sacrifice Performed</div>
                        <div className="text-sm text-muted-foreground">According to Islamic guidelines</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">4</div>
                      <div>
                        <div className="font-semibold">Meat Distribution</div>
                        <div className="text-sm text-muted-foreground">1/3 family, 1/3 neighbors, 1/3 poor</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">5</div>
                      <div>
                        <div className="font-semibold">NFT Certificate</div>
                        <div className="text-sm text-muted-foreground">Proof of Qurban minted to your wallet</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="text-center">
                <Button onClick={handlePayment} size="lg" variant="gold">
                  Proceed to Payment - ${selectedAnimal.price}
                </Button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gradient mb-4">Payment Status</h2>
                <Card className="max-w-2xl mx-auto">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-center space-x-2">
                      <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                      <span>Processing Payment</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="bg-primary/10 rounded-lg p-4">
                        <div className="text-center mb-4">
                          <div className="text-3xl font-bold text-accent">${selectedAnimal?.price}</div>
                          <div className="text-sm text-muted-foreground">
                            {selectedAnimal?.name}
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span>Payment Status:</span>
                            <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">
                              50% Paid
                            </span>
                          </div>
                          <div className="w-full bg-primary/20 rounded-full h-3">
                            <div className="bg-accent h-3 rounded-full w-1/2 transition-all duration-500"></div>
                          </div>
                          <div className="text-center text-sm text-muted-foreground">
                            Awaiting blockchain confirmation...
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-semibold text-center">Next Steps</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-accent rounded-full"></div>
                            <span>Smart contract will secure your payment</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-primary/50 rounded-full"></div>
                            <span>You'll receive confirmation once fully processed</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-primary/50 rounded-full"></div>
                            <span>NFT certificate will be minted to your wallet</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-primary/50 rounded-full"></div>
                            <span>Progress updates during Eid al-Adha</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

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
