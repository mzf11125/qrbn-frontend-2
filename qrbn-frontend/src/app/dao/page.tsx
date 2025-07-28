"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Textarea } from '@/components/ui/textarea'
import { MosqueIcon } from '@/components/icons/islamic-icons'

type UserRole = 'founder' | 'org_rep' | 'shariah_council' | 'community_member'
type ProposalStatus = 'active' | 'passed' | 'rejected' | 'pending_review'
type VoteChoice = 'yes' | 'no' | 'abstain'

interface Proposal {
  id: number
  title: string
  description: string
  fullDescription: string
  status: ProposalStatus
  submittedBy: UserRole
  submittedDate: string
  endDate: string
  votes: {
    yes: number
    no: number
    abstain: number
  }
  weightedVotes: {
    yes: number
    no: number
    abstain: number
  }
  userVote?: VoteChoice
  shariahReview?: {
    approved: boolean
    comments: string
    reviewedBy: string
  }
  requiredQuorum: number
  currentParticipation: number
}

interface TreasuryData {
  totalFunds: number
  distributed: number
  operational: number
  reserved: number
  lastUpdate: string
}

export default function DAOVotingPage() {
  const [userRole] = useState<UserRole>('community_member')
  const [selectedProposal, setSelectedProposal] = useState<number | null>(null)
  const [newProposal, setNewProposal] = useState({
    title: '',
    description: '',
    fullDescription: ''
  })
  const [showCreateProposal, setShowCreateProposal] = useState(false)

  const roleWeights: Record<UserRole, number> = {
    founder: 1,
    org_rep: 1.5,
    shariah_council: 2, // Can be 2x if fatwa is involved
    community_member: 1
  }

  const treasuryData: TreasuryData = {
    totalFunds: 2500000,
    distributed: 2437500, // 97.5%
    operational: 62500,   // 2.5%
    reserved: 0,
    lastUpdate: '2024-12-15'
  }

  const proposals: Proposal[] = [
    {
      id: 1,
      title: 'Increase Refugee Aid Allocation to 45%',
      description: 'Proposal to increase refugee aid allocation from current 35% to 45% due to increased global refugee crisis',
      fullDescription: `Given the escalating global refugee crisis, particularly affecting Muslim communities in Syria, Myanmar, and Afghanistan, this proposal seeks to increase our refugee aid allocation from 35% to 45% of total Zakat funds.

Current allocation breakdown:
- Orphan Care: 40%
- Refugee Aid: 35%
- Local Poverty: 25%

Proposed allocation:
- Orphan Care: 35%
- Refugee Aid: 45%
- Local Poverty: 20%

This change would redirect approximately $250,000 annually to refugee assistance programs, helping an estimated 500 additional refugee families access basic necessities including food, shelter, medical care, and education for children.

Our partner organizations in Jordan, Turkey, and Bangladesh have confirmed capacity to effectively distribute these additional funds while maintaining full transparency and Islamic compliance in their operations.`,
      status: 'active',
      submittedBy: 'org_rep',
      submittedDate: '2024-12-01',
      endDate: '2024-12-31',
      votes: { yes: 1250, no: 430, abstain: 120 },
      weightedVotes: { yes: 1875, no: 545, abstain: 150 },
      shariahReview: {
        approved: true,
        comments: 'This proposal aligns with Islamic principles of helping refugees (muhajirun) and prioritizing those in greatest need. The redistribution maintains proper balance between different categories of recipients.',
        reviewedBy: 'Dr. Ahmad ibn Yusuf'
      },
      requiredQuorum: 30,
      currentParticipation: 45
    },
    {
      id: 2,
      title: 'Partner with Islamic Relief for Syria Operations',
      description: 'Approve new partnership with Islamic Relief Worldwide for expanded operations in northern Syria',
      fullDescription: `This proposal seeks approval for a strategic partnership with Islamic Relief Worldwide to expand our humanitarian operations in northern Syria through their established networks and expertise.

Partnership Details:
- Duration: 2-year initial agreement with annual reviews
- Focus Areas: Emergency relief, medical aid, education, and orphan support
- Geographical Coverage: Idlib, Aleppo, and Hama provinces
- Estimated Impact: 15,000 individuals reached monthly

Islamic Relief brings:
- 38+ years of humanitarian experience
- Established presence in Syria since 2011
- Full Shariah compliance and oversight
- Transparent reporting and fund tracking
- Local staff and cultural understanding

Financial Commitment:
- Minimum $500,000 annually from refugee allocation
- Quarterly fund transfers with milestone-based releases
- Independent audit requirements
- Full transparency reporting to QRBN community

This partnership would significantly enhance our ability to provide direct, effective aid to Syrian refugees and internally displaced persons while maintaining our commitment to transparency and Islamic principles.`,
      status: 'passed',
      submittedBy: 'founder',
      submittedDate: '2024-11-01',
      endDate: '2024-11-30',
      votes: { yes: 1680, no: 245, abstain: 75 },
      weightedVotes: { yes: 2142, no: 315, abstain: 93 },
      userVote: 'yes',
      shariahReview: {
        approved: true,
        comments: 'Islamic Relief Worldwide has demonstrated consistent adherence to Islamic principles in their humanitarian work. This partnership is permissible and beneficial for the Ummah.',
        reviewedBy: 'Dr. Fatima Al-Zahra'
      },
      requiredQuorum: 30,
      currentParticipation: 52
    },
    {
      id: 3,
      title: 'Implement Zakat Distribution Tracking System',
      description: 'Deploy blockchain-based tracking system for end-to-end Zakat distribution monitoring',
      fullDescription: `This proposal outlines the implementation of a comprehensive blockchain-based tracking system to provide unprecedented transparency in Zakat distribution from collection to final recipient.

Technical Implementation:
- Smart contract-based fund tracking
- QR code verification for recipients
- Real-time distribution updates
- Photo/video documentation (privacy-compliant)
- GPS location verification
- Multi-signature approval for large distributions

Benefits:
- Complete transparency for donors
- Reduced administrative overhead
- Prevention of double-distribution
- Enhanced accountability for partner organizations
- Real-time impact reporting
- Improved donor confidence

Privacy Considerations:
- All recipient data encrypted and anonymized
- Compliance with GDPR and local privacy laws
- Opt-in basis for detailed tracking
- Religious sensitivity maintained

Budget Requirements:
- Development costs: $150,000
- Annual maintenance: $25,000
- Training and implementation: $30,000
- Total Year 1: $205,000 (from operational fund)

Timeline:
- Development: 6 months
- Testing: 2 months
- Pilot program: 3 months
- Full deployment: 1 month

This system will set a new standard for Islamic charitable organizations globally and ensure complete accountability to Allah (SWT) and our community.`,
      status: 'pending_review',
      submittedBy: 'community_member',
      submittedDate: '2024-12-10',
      endDate: '2024-12-25',
      votes: { yes: 892, no: 156, abstain: 67 },
      weightedVotes: { yes: 1038, no: 187, abstain: 78 },
      requiredQuorum: 30,
      currentParticipation: 28
    }
  ]

  const handleVote = (proposalId: number, vote: VoteChoice) => {
    // TODO: Implement actual voting logic with smart contract
    console.log(`Voting ${vote} on proposal ${proposalId}`)
  }

  const submitProposal = () => {
    // TODO: Implement proposal submission
    console.log('Submitting proposal:', newProposal)
    setShowCreateProposal(false)
    setNewProposal({ title: '', description: '', fullDescription: '' })
  }

  const getRoleLabel = (role: UserRole): string => {
    const labels = {
      founder: 'Founder',
      org_rep: 'Organization Rep',
      shariah_council: 'Shariah Council',
      community_member: 'Community Member'
    }
    return labels[role]
  }

  const getStatusColor = (status: ProposalStatus): string => {
    const colors = {
      active: 'bg-accent/20 text-accent',
      passed: 'bg-green-500/20 text-green-400',
      rejected: 'bg-red-500/20 text-red-400',
      pending_review: 'bg-orange-500/20 text-orange-400'
    }
    return colors[status]
  }

  return (
    <div className="min-h-screen bg-background geometric-pattern">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 md:p-8 border-b border-primary/20">
        <div className="flex items-center space-x-3">
          <MosqueIcon className="text-accent" size={32} />
          <h1 className="text-2xl font-bold text-gradient">QRBN.app</h1>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant="gold">{getRoleLabel(userRole)}</Badge>
          <Button variant="ghost">← Back to Dashboard</Button>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gradient mb-4">DAO Governance</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Participate in community decisions guided by Islamic principles and Shariah Council oversight
          </p>
        </div>

        {/* Treasury Overview */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Treasury Overview</CardTitle>
            <CardDescription>Current fund allocation and distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">${treasuryData.totalFunds.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Total Funds</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">${treasuryData.distributed.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Distributed (97.5%)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">${treasuryData.operational.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Operations (2.5%)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">${treasuryData.reserved.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Reserved</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Distribution Progress</span>
                <span>{((treasuryData.distributed / treasuryData.totalFunds) * 100).toFixed(1)}%</span>
              </div>
              <Progress value={(treasuryData.distributed / treasuryData.totalFunds) * 100} />
            </div>
          </CardContent>
        </Card>

        {/* Voting Rights */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Voting Structure</CardTitle>
            <CardDescription>Understanding voting weights and governance roles</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Role-Based Voting Weights</h4>
                <div className="space-y-2">
                  {Object.entries(roleWeights).map(([role, weight]) => (
                    <div key={role} className="flex justify-between items-center p-2 rounded-lg bg-primary/5">
                      <span className={`text-sm ${role === userRole ? 'font-semibold text-accent' : ''}`}>
                        {getRoleLabel(role as UserRole)}
                        {role === userRole && ' (You)'}
                      </span>
                      <span className="text-accent">
                        {weight}x {role === 'shariah_council' && '(2x if fatwa)'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Governance Principles</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <span>All proposals must pass Shariah Council review</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <span>30% minimum participation required for validity</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <span>Weighted majority needed for approval</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <span>Emergency proposals can be expedited</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-semibold">Active Proposals</h3>
          <Button onClick={() => setShowCreateProposal(true)} variant="gold">
            Submit Proposal
          </Button>
        </div>

        {/* Proposals */}
        <div className="space-y-6">
          {proposals.map((proposal) => (
            <Card key={proposal.id} className="overflow-hidden">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <CardTitle className="text-lg">{proposal.title}</CardTitle>
                      <Badge className={getStatusColor(proposal.status)}>
                        {proposal.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <CardDescription className="mb-3">{proposal.description}</CardDescription>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>By: {getRoleLabel(proposal.submittedBy)}</span>
                      <span>•</span>
                      <span>Ends: {proposal.endDate}</span>
                      <span>•</span>
                      <span>Participation: {proposal.currentParticipation}%</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Shariah Review */}
                {proposal.shariahReview && (
                  <div className={`p-4 rounded-lg ${
                    proposal.shariahReview.approved 
                      ? 'bg-accent/10 border border-accent/20' 
                      : 'bg-red-500/10 border border-red-500/20'
                  }`}>
                    <div className="flex items-center space-x-2 mb-2">
                      <div className={`w-4 h-4 rounded-full ${
                        proposal.shariahReview.approved ? 'bg-accent' : 'bg-red-500'
                      }`}></div>
                      <span className="font-semibold text-sm">
                        Shariah Council Review - {proposal.shariahReview.approved ? 'Approved' : 'Needs Revision'}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{proposal.shariahReview.comments}</p>
                    <p className="text-xs text-muted-foreground">Reviewed by: {proposal.shariahReview.reviewedBy}</p>
                  </div>
                )}

                {/* Voting Results */}
                <div>
                  <div className="flex justify-between text-sm mb-3">
                    <span>Voting Results (Weighted)</span>
                    <span>Quorum: {proposal.currentParticipation}% / {proposal.requiredQuorum}%</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm flex items-center space-x-2">
                        <span>Yes</span>
                        <span className="text-muted-foreground">
                          ({proposal.votes.yes} votes, {proposal.weightedVotes.yes} weighted)
                        </span>
                      </span>
                      <div className="flex-1 mx-4">
                        <Progress value={(proposal.weightedVotes.yes / (proposal.weightedVotes.yes + proposal.weightedVotes.no + proposal.weightedVotes.abstain)) * 100} />
                      </div>
                      <span className="text-accent text-sm font-semibold">
                        {Math.round((proposal.weightedVotes.yes / (proposal.weightedVotes.yes + proposal.weightedVotes.no + proposal.weightedVotes.abstain)) * 100)}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm flex items-center space-x-2">
                        <span>No</span>
                        <span className="text-muted-foreground">
                          ({proposal.votes.no} votes, {proposal.weightedVotes.no} weighted)
                        </span>
                      </span>
                      <div className="flex-1 mx-4">
                        <div className="w-full bg-primary/20 rounded-full h-2">
                          <div 
                            className="bg-red-500 h-2 rounded-full"
                            style={{ 
                              width: `${(proposal.weightedVotes.no / (proposal.weightedVotes.yes + proposal.weightedVotes.no + proposal.weightedVotes.abstain)) * 100}%`
                            }}
                          ></div>
                        </div>
                      </div>
                      <span className="text-red-400 text-sm font-semibold">
                        {Math.round((proposal.weightedVotes.no / (proposal.weightedVotes.yes + proposal.weightedVotes.no + proposal.weightedVotes.abstain)) * 100)}%
                      </span>
                    </div>
                    {proposal.weightedVotes.abstain > 0 && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm flex items-center space-x-2">
                          <span>Abstain</span>
                          <span className="text-muted-foreground">
                            ({proposal.votes.abstain} votes, {proposal.weightedVotes.abstain} weighted)
                          </span>
                        </span>
                        <div className="flex-1 mx-4">
                          <div className="w-full bg-primary/20 rounded-full h-2">
                            <div 
                              className="bg-muted-foreground h-2 rounded-full"
                              style={{ 
                                width: `${(proposal.weightedVotes.abstain / (proposal.weightedVotes.yes + proposal.weightedVotes.no + proposal.weightedVotes.abstain)) * 100}%`
                              }}
                            ></div>
                          </div>
                        </div>
                        <span className="text-muted-foreground text-sm font-semibold">
                          {Math.round((proposal.weightedVotes.abstain / (proposal.weightedVotes.yes + proposal.weightedVotes.no + proposal.weightedVotes.abstain)) * 100)}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center pt-4 border-t border-primary/10">
                  <div className="flex items-center space-x-2">
                    {proposal.userVote ? (
                      <Badge variant="gold">You voted: {proposal.userVote}</Badge>
                    ) : (
                      <span className="text-sm text-muted-foreground">You haven't voted yet</span>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedProposal(selectedProposal === proposal.id ? null : proposal.id)}
                    >
                      {selectedProposal === proposal.id ? 'Hide Details' : 'View Details'}
                    </Button>
                    {proposal.status === 'active' && !proposal.userVote && (
                      <div className="space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleVote(proposal.id, 'no')}
                        >
                          Vote No
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleVote(proposal.id, 'abstain')}
                        >
                          Abstain
                        </Button>
                        <Button 
                          variant="gold" 
                          size="sm"
                          onClick={() => handleVote(proposal.id, 'yes')}
                        >
                          Vote Yes
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Full Description */}
                {selectedProposal === proposal.id && (
                  <div className="pt-4 border-t border-primary/10">
                    <h4 className="font-semibold mb-3">Full Proposal Details</h4>
                    <div className="prose prose-sm max-w-none text-muted-foreground">
                      {proposal.fullDescription.split('\n\n').map((paragraph, index) => (
                        <p key={index} className="mb-3">{paragraph}</p>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Create Proposal Modal */}
        {showCreateProposal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle>Submit New Proposal</CardTitle>
                <CardDescription>
                  Propose changes to QRBN governance, funding allocation, or operations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Proposal Title</label>
                  <input
                    type="text"
                    value={newProposal.title}
                    onChange={(e) => setNewProposal({...newProposal, title: e.target.value})}
                    className="w-full p-3 bg-input border border-primary rounded-md text-foreground"
                    placeholder="Enter a clear, descriptive title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Brief Description</label>
                  <Textarea
                    value={newProposal.description}
                    onChange={(e) => setNewProposal({...newProposal, description: e.target.value})}
                    placeholder="Provide a concise summary of your proposal"
                    className="h-20"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Full Proposal Details</label>
                  <Textarea
                    value={newProposal.fullDescription}
                    onChange={(e) => setNewProposal({...newProposal, fullDescription: e.target.value})}
                    placeholder="Provide comprehensive details including rationale, implementation plan, budget requirements, timeline, and expected outcomes"
                    className="h-32"
                  />
                </div>

                <div className="bg-primary/5 rounded-lg p-4">
                  <h5 className="font-semibold mb-2">Submission Guidelines</h5>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>• All proposals undergo Shariah Council review before voting</p>
                    <p>• Include clear rationale and Islamic compliance considerations</p>
                    <p>• Specify budget requirements and funding sources</p>
                    <p>• Provide realistic timeline and implementation plan</p>
                    <p>• Consider impact on all community members</p>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowCreateProposal(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={submitProposal}
                    disabled={!newProposal.title || !newProposal.description || !newProposal.fullDescription}
                    className="flex-1"
                    variant="gold"
                  >
                    Submit for Review
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
