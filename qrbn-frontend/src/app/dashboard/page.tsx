"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MosqueIcon, KaabaIcon, QurbanIcon } from '@/components/icons/islamic-icons'
import { useRouter } from 'next/navigation'

type TabType = 'history' | 'nfts' | 'votes'

export def                          <div className="space-x-2">
                            <Button variant="outline" size="sm">Vote No</Button>
                            <Button variant="gold" size="sm">Vote Yes</Button>
                          </div>
                        )}
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => router.push('/dao')}
                        >
                          View All Proposals
                        </Button> function DashboardPage() {
  const [activeTab, setActiveTab] = useState<TabType>('history')
  const router = useRouter()

  const donationHistory = [
    {
      id: 1,
      type: 'Zakat Maal',
      amount: 125,
      date: '2024-03-15',
      status: 'Distributed',
      txHash: '0x1234...abcd'
    },
    {
      id: 2,
      type: 'Qurban - Goat',
      amount: 250,
      date: '2024-06-28',
      status: 'Complete',
      txHash: '0x5678...efgh'
    },
    {
      id: 3,
      type: 'Zakat Fitrah',
      amount: 45,
      date: '2024-04-09',
      status: 'Distributed',
      txHash: '0x9012...ijkl'
    }
  ]

  const nftCertificates = [
    {
      id: 1,
      name: 'Zakat Maal Certificate 2024',
      image: '/api/placeholder/300/300',
      description: 'NFT proof of Zakat Maal contribution',
      traits: {
        amount: '$125',
        date: '2024-03-15',
        type: 'Zakat Maal'
      }
    },
    {
      id: 2,
      name: 'Qurban Sacrifice Certificate',
      image: '/api/placeholder/300/300',
      description: 'NFT proof of Qurban participation',
      traits: {
        animal: 'Goat',
        amount: '$250',
        date: '2024-06-28'
      }
    }
  ]

  const votes = [
    {
      id: 1,
      title: 'Increase Refugee Aid Allocation',
      description: 'Proposal to increase refugee aid from 35% to 40% of total Zakat funds',
      status: 'Active',
      endDate: '2024-12-31',
      yesVotes: 75,
      noVotes: 25,
      userVote: null
    },
    {
      id: 2,
      title: 'Add New Distribution Partner in Syria',
      description: 'Approve partnership with verified organization for Syria aid distribution',
      status: 'Passed',
      endDate: '2024-11-15',
      yesVotes: 85,
      noVotes: 15,
      userVote: 'yes'
    }
  ]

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
        {/* Dashboard Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gradient mb-4">Your Dashboard</h2>
          <p className="text-muted-foreground">Track your Islamic finance contributions and community participation</p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-accent mb-2">$420</div>
              <div className="text-sm text-muted-foreground">Total Contributed</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-accent mb-2">3</div>
              <div className="text-sm text-muted-foreground">Donations Made</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-accent mb-2">2</div>
              <div className="text-sm text-muted-foreground">NFT Certificates</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-accent mb-2">150</div>
              <div className="text-sm text-muted-foreground">People Helped</div>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-card-glow rounded-lg p-1 flex space-x-1">
            <Button
              variant={activeTab === 'history' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('history')}
              className="px-6"
            >
              Donation History
            </Button>
            <Button
              variant={activeTab === 'nfts' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('nfts')}
              className="px-6"
            >
              NFT Certificates
            </Button>
            <Button
              variant={activeTab === 'votes' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('votes')}
              className="px-6"
            >
              My Votes
            </Button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-6xl mx-auto">
          {activeTab === 'history' && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-semibold mb-2">Donation History</h3>
                <p className="text-muted-foreground">Track all your Islamic finance contributions</p>
              </div>

              <div className="space-y-4">
                {donationHistory.map((donation) => (
                  <Card key={donation.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="p-3 bg-primary/20 rounded-full">
                            {donation.type.includes('Zakat') ? (
                              <KaabaIcon className="text-accent" size={24} />
                            ) : (
                              <QurbanIcon className="text-accent" size={24} />
                            )}
                          </div>
                          <div>
                            <div className="font-semibold">{donation.type}</div>
                            <div className="text-sm text-muted-foreground">{donation.date}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-accent">${donation.amount}</div>
                          <div className={`text-sm px-2 py-1 rounded-full ${
                            donation.status === 'Complete' || donation.status === 'Distributed'
                              ? 'bg-accent/20 text-accent'
                              : 'bg-primary/20 text-primary'
                          }`}>
                            {donation.status}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-primary/10">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">
                            Transaction: {donation.txHash}
                          </span>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Impact Visualization */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Impact</CardTitle>
                  <CardDescription>See how your contributions are making a difference</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                      <div className="text-2xl font-bold text-accent mb-2">65</div>
                      <div className="text-sm">Orphans Supported</div>
                    </div>
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                      <div className="text-2xl font-bold text-accent mb-2">45</div>
                      <div className="text-sm">Refugee Families</div>
                    </div>
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                      <div className="text-2xl font-bold text-accent mb-2">40</div>
                      <div className="text-sm">Local Community</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'nfts' && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-semibold mb-2">NFT Certificates</h3>
                <p className="text-muted-foreground">Your blockchain-verified proof of Islamic charitable contributions</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {nftCertificates.map((nft) => (
                  <Card key={nft.id} className="overflow-hidden hover:scale-105 transition-all">
                    <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <div className="text-center">
                        <MosqueIcon className="mx-auto mb-4 text-accent" size={64} />
                        <div className="text-sm font-semibold">{nft.name}</div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold">{nft.name}</h4>
                        <p className="text-sm text-muted-foreground">{nft.description}</p>
                        <div className="space-y-1 text-xs">
                          {Object.entries(nft.traits).map(([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <span className="capitalize">{key}:</span>
                              <span className="text-accent">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="w-full mt-4">
                        View on OpenSea
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>About NFT Certificates</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-sm text-muted-foreground">
                    <p>
                      Your NFT certificates serve as permanent, blockchain-verified proof of your Islamic charitable contributions. 
                      These are not just digital collectibles, but meaningful representations of your faith and generosity.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold text-foreground mb-2">Features:</h5>
                        <ul className="space-y-1">
                          <li>• Blockchain-verified authenticity</li>
                          <li>• Permanent record of contribution</li>
                          <li>• Shariah-compliant metadata</li>
                          <li>• Transfer to family members</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground mb-2">Uses:</h5>
                        <ul className="space-y-1">
                          <li>• Proof for tax deductions</li>
                          <li>• Community recognition</li>
                          <li>• Family heritage records</li>
                          <li>• DAO voting eligibility</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'votes' && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-semibold mb-2">DAO Governance</h3>
                <p className="text-muted-foreground">Participate in community decisions with Shariah Council guidance</p>
              </div>

              <div className="space-y-6">
                {votes.map((vote) => (
                  <Card key={vote.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{vote.title}</CardTitle>
                          <CardDescription>{vote.description}</CardDescription>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm ${
                          vote.status === 'Active' 
                            ? 'bg-accent/20 text-accent' 
                            : 'bg-primary/20 text-primary'
                        }`}>
                          {vote.status}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Voting Results</span>
                            <span>Ends: {vote.endDate}</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Yes ({vote.yesVotes}%)</span>
                              <div className="flex-1 mx-4 bg-primary/20 rounded-full h-2">
                                <div 
                                  className="bg-accent h-2 rounded-full transition-all"
                                  style={{ width: `${vote.yesVotes}%` }}
                                ></div>
                              </div>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm">No ({vote.noVotes}%)</span>
                              <div className="flex-1 mx-4 bg-primary/20 rounded-full h-2">
                                <div 
                                  className="bg-muted-foreground h-2 rounded-full transition-all"
                                  style={{ width: `${vote.noVotes}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-primary/10">
                          <div className="text-sm">
                            {vote.userVote ? (
                              <span className="text-accent">You voted: {vote.userVote}</span>
                            ) : (
                              <span className="text-muted-foreground">You haven't voted yet</span>
                            )}
                          </div>
                          {vote.status === 'Active' && !vote.userVote && (
                            <div className="space-x-2">
                              <Button variant="outline" size="sm">Vote No</Button>
                              <Button variant="gold" size="sm">Vote Yes</Button>
                            </div>
                          )}
                        </div>

                        <div className="bg-primary/5 rounded-lg p-3">
                          <div className="flex items-center space-x-2 text-sm">
                            <div className="w-4 h-4 bg-accent rounded-full"></div>
                            <span className="font-semibold">Shariah Council Review</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            This proposal has been reviewed and approved by our Shariah Advisory Council for Islamic compliance.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>DAO Governance Structure</CardTitle>
                  <CardDescription>Understanding voting rights and treasury management</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold mb-3">Voting Roles</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Shariah Council</span>
                          <span className="text-accent">2x weight (if fatwa)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Organization Reps</span>
                          <span className="text-accent">1.5x weight</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Community Members</span>
                          <span className="text-accent">1x weight</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Founders</span>
                          <span className="text-accent">1x weight</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-3">Treasury Allocation</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Distribution</span>
                          <span className="text-accent">97.5%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Operations</span>
                          <span className="text-accent">2.5%</span>
                        </div>
                      </div>
                      <div className="mt-4 w-full bg-primary/20 rounded-full h-3">
                        <div className="bg-accent h-3 rounded-full w-[97.5%]"></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
