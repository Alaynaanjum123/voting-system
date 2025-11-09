"use client"

import { useState, useEffect } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { LogoutButton } from "@/components/logout-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Vote, CheckCircle, AlertCircle, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Mock data - replace with real data from database
const mockElections = [
  {
    id: 1,
    title: "Presidential Election 2024",
    description: "Choose the next President of the United States",
    status: "active",
    endDate: "2024-01-30",
    position: "President",
    candidates: [
      {
        id: 1,
        name: "John Smith",
        party: "Democratic Party",
        bio: "Former Senator with 20 years of public service experience.",
        image: "/professional-male-headshot.png",
      },
      {
        id: 2,
        name: "Sarah Johnson",
        party: "Republican Party",
        bio: "Business leader and former Governor with proven leadership record.",
        image: "/professional-headshot-female.png",
      },
      {
        id: 3,
        name: "Mike Davis",
        party: "Independent",
        bio: "Community organizer focused on grassroots change and reform.",
        image: "/professional-headshot-male-glasses.png",
      },
    ],
  },
  {
    id: 2,
    title: "Local Council Elections",
    description: "Select your local council representatives",
    status: "upcoming",
    endDate: "2024-02-15",
    position: "Council Member",
    candidates: [],
  },
]

export default function VotePage() {
  const [selectedElection, setSelectedElection] = useState<number | null>(null)
  const [selectedCandidate, setSelectedCandidate] = useState<string>("")
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false)
  const [isVoteSubmitted, setIsVoteSubmitted] = useState(false)
  const [hasVoted, setHasVoted] = useState<Record<number, boolean>>({})
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Check if user has already voted in any elections
    const votedElections = localStorage.getItem("userVotes")
    if (votedElections) {
      setHasVoted(JSON.parse(votedElections))
    }
  }, [])

  const activeElections = mockElections.filter((election) => election.status === "active")
  const currentElection = selectedElection ? mockElections.find((e) => e.id === selectedElection) : null

  const handleElectionSelect = (electionId: number) => {
    setSelectedElection(electionId)
    setSelectedCandidate("")
  }

  const handleVoteSubmit = () => {
    if (!selectedCandidate || !currentElection) return
    setIsConfirmDialogOpen(true)
  }

  const confirmVote = async () => {
    if (!selectedCandidate || !currentElection) return

    setIsLoading(true)

    // Mock vote submission - replace with real API call
    setTimeout(() => {
      // Record the vote
      const newVotedElections = { ...hasVoted, [currentElection.id]: true }
      setHasVoted(newVotedElections)
      localStorage.setItem("userVotes", JSON.stringify(newVotedElections))

      // Store vote details (in real app, this would be encrypted and stored securely)
      const voteRecord = {
        electionId: currentElection.id,
        candidateId: selectedCandidate,
        timestamp: new Date().toISOString(),
      }
      const existingVotes = JSON.parse(localStorage.getItem("voteRecords") || "[]")
      existingVotes.push(voteRecord)
      localStorage.setItem("voteRecords", JSON.stringify(existingVotes))

      setIsConfirmDialogOpen(false)
      setIsVoteSubmitted(true)
      setIsLoading(false)
    }, 2000)
  }

  const getSelectedCandidateName = () => {
    if (!currentElection || !selectedCandidate) return ""
    const candidate = currentElection.candidates.find((c) => c.id.toString() === selectedCandidate)
    return candidate ? candidate.name : ""
  }

  if (isVoteSubmitted) {
    return (
      <AuthGuard>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
          <Card className="border-0 shadow-xl max-w-md w-full">
            <CardHeader className="text-center pb-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-slate-900">Vote Submitted Successfully!</CardTitle>
              <CardDescription className="text-slate-600">
                Your vote has been securely recorded and counted
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="bg-green-50 p-6 rounded-lg text-center">
                <h3 className="font-semibold text-green-900 mb-2">Vote Details</h3>
                <p className="text-sm text-green-800">Election: {currentElection?.title}</p>
                <p className="text-sm text-green-800">Candidate: {getSelectedCandidateName()}</p>
                <p className="text-xs text-green-600 mt-2">
                  Vote ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Button onClick={() => setSelectedElection(null)} className="w-full">
                  Vote in Another Election
                </Button>
                <Button variant="outline" asChild className="w-full bg-transparent">
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Header */}
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-3">
                <Vote className="h-8 w-8 text-blue-600" />
                <div>
                  <h1 className="text-xl font-bold text-slate-900">Secure Voting Portal</h1>
                  <p className="text-sm text-slate-600">Cast your vote securely</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Link href="/" className="text-slate-600 hover:text-blue-600 transition-colors">
                  <ArrowLeft className="h-4 w-4 mr-2 inline" />
                  Home
                </Link>
                <LogoutButton />
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {!selectedElection ? (
            // Election Selection
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Available Elections</h2>
                <p className="text-slate-600">Select an election to cast your vote</p>
              </div>

              {activeElections.length === 0 ? (
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-12 text-center">
                    <Clock className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">No Active Elections</h3>
                    <p className="text-slate-600">There are currently no elections available for voting.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-6">
                  {activeElections.map((election) => (
                    <Card
                      key={election.id}
                      className={`border-0 shadow-lg cursor-pointer transition-all hover:shadow-xl ${
                        hasVoted[election.id] ? "opacity-60" : ""
                      }`}
                      onClick={() => !hasVoted[election.id] && handleElectionSelect(election.id)}
                    >
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="flex items-center gap-2">
                              {election.title}
                              {hasVoted[election.id] && (
                                <Badge variant="secondary" className="bg-green-100 text-green-800">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Voted
                                </Badge>
                              )}
                            </CardTitle>
                            <CardDescription className="mt-2">{election.description}</CardDescription>
                          </div>
                          <Badge variant="default">Active</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-4 text-sm text-slate-600">
                            <span>Position: {election.position}</span>
                            <span>Candidates: {election.candidates.length}</span>
                            <span>Ends: {election.endDate}</span>
                          </div>
                          {!hasVoted[election.id] && (
                            <Button size="sm">
                              <Vote className="h-4 w-4 mr-2" />
                              Vote Now
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          ) : (
            // Voting Interface
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <Button variant="outline" onClick={() => setSelectedElection(null)} size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Elections
                </Button>
              </div>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl">{currentElection?.title}</CardTitle>
                  <CardDescription>{currentElection?.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Alert className="mb-6">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Please review all candidates carefully before making your selection. Your vote cannot be changed
                      once submitted.
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold">Select your candidate for {currentElection?.position}:</h3>

                    <RadioGroup value={selectedCandidate} onValueChange={setSelectedCandidate}>
                      <div className="space-y-4">
                        {currentElection?.candidates.map((candidate) => (
                          <div key={candidate.id} className="flex items-start space-x-4">
                            <RadioGroupItem
                              value={candidate.id.toString()}
                              id={`candidate-${candidate.id}`}
                              className="mt-4"
                            />
                            <Label htmlFor={`candidate-${candidate.id}`} className="flex-1 cursor-pointer">
                              <Card className="border-2 hover:border-blue-200 transition-colors">
                                <CardContent className="p-6">
                                  <div className="flex items-start gap-4">
                                    <img
                                      src={candidate.image || "/placeholder.svg"}
                                      alt={candidate.name}
                                      className="w-16 h-16 rounded-full object-cover"
                                    />
                                    <div className="flex-1">
                                      <h4 className="text-lg font-semibold text-slate-900">{candidate.name}</h4>
                                      <p className="text-blue-600 font-medium mb-2">{candidate.party}</p>
                                      <p className="text-slate-600 text-sm">{candidate.bio}</p>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>

                    <div className="pt-6 border-t">
                      <Button
                        onClick={handleVoteSubmit}
                        disabled={!selectedCandidate}
                        size="lg"
                        className="w-full text-lg"
                      >
                        <Vote className="h-5 w-5 mr-2" />
                        Submit Vote
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Confirmation Dialog */}
        <Dialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm Your Vote</DialogTitle>
              <DialogDescription>
                Please review your selection carefully. Once submitted, your vote cannot be changed.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-slate-900 mb-2">Vote Summary</h4>
                <p className="text-sm">
                  <strong>Election:</strong> {currentElection?.title}
                </p>
                <p className="text-sm">
                  <strong>Position:</strong> {currentElection?.position}
                </p>
                <p className="text-sm">
                  <strong>Your Choice:</strong> {getSelectedCandidateName()}
                </p>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setIsConfirmDialogOpen(false)}
                  className="flex-1 bg-transparent"
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button onClick={confirmVote} className="flex-1" disabled={isLoading}>
                  {isLoading ? "Submitting..." : "Confirm Vote"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AuthGuard>
  )
}
