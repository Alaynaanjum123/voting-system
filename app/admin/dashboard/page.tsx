"use client"

import { useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { LogoutButton } from "@/components/logout-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  BarChart3,
  Users,
  Vote,
  Settings,
  Plus,
  Edit,
  Trash2,
  Eye,
  Shield,
  UserCheck,
  TrendingUp,
  AlertCircle,
} from "lucide-react"

// Mock data - replace with real data from database
const mockStats = {
  totalVoters: 2456,
  activeElections: 2,
  totalVotes: 1834,
  registrationsPending: 23,
}

const mockElections = [
  {
    id: 1,
    title: "Presidential Election 2024",
    status: "active",
    startDate: "2024-01-15",
    endDate: "2024-01-30",
    totalVotes: 1234,
    candidates: 4,
  },
  {
    id: 2,
    title: "Local Council Elections",
    status: "upcoming",
    startDate: "2024-02-01",
    endDate: "2024-02-15",
    totalVotes: 0,
    candidates: 6,
  },
]

const mockCandidates = [
  {
    id: 1,
    name: "John Smith",
    party: "Democratic Party",
    position: "President",
    votes: 567,
    electionId: 1,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    party: "Republican Party",
    position: "President",
    votes: 445,
    electionId: 1,
  },
  {
    id: 3,
    name: "Mike Davis",
    party: "Independent",
    position: "President",
    votes: 222,
    electionId: 1,
  },
]

const mockVoters = [
  {
    id: 1,
    name: "Alice Brown",
    email: "alice@example.com",
    status: "verified",
    registrationDate: "2024-01-10",
    hasVoted: true,
  },
  {
    id: 2,
    name: "Bob Wilson",
    email: "bob@example.com",
    status: "pending",
    registrationDate: "2024-01-12",
    hasVoted: false,
  },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isAddCandidateOpen, setIsAddCandidateOpen] = useState(false)
  const [isAddElectionOpen, setIsAddElectionOpen] = useState(false)

  const [newCandidate, setNewCandidate] = useState({
    name: "",
    party: "",
    position: "",
    bio: "",
    electionId: "",
  })

  const [newElection, setNewElection] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    positions: "",
  })

  const handleAddCandidate = () => {
    console.log("Adding candidate:", newCandidate)
    setIsAddCandidateOpen(false)
    setNewCandidate({ name: "", party: "", position: "", bio: "", electionId: "" })
  }

  const handleAddElection = () => {
    console.log("Adding election:", newElection)
    setIsAddElectionOpen(false)
    setNewElection({ title: "", description: "", startDate: "", endDate: "", positions: "" })
  }

  return (
    <AuthGuard requireAdmin>
      <div className="min-h-screen bg-slate-50">
        {/* Header */}
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-3">
                <Shield className="h-8 w-8 text-red-600" />
                <div>
                  <h1 className="text-xl font-bold text-slate-900">Admin Dashboard</h1>
                  <p className="text-sm text-slate-600">VoteSecure Management Portal</p>
                </div>
              </div>
              <LogoutButton isAdmin variant="outline" />
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="elections" className="flex items-center gap-2">
                <Vote className="h-4 w-4" />
                Elections
              </TabsTrigger>
              <TabsTrigger value="candidates" className="flex items-center gap-2">
                <UserCheck className="h-4 w-4" />
                Candidates
              </TabsTrigger>
              <TabsTrigger value="voters" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Voters
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Settings
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Registered Voters</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockStats.totalVoters.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">+12% from last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Elections</CardTitle>
                    <Vote className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockStats.activeElections}</div>
                    <p className="text-xs text-muted-foreground">2 upcoming</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Votes Cast</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockStats.totalVotes.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">74.7% turnout rate</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Registrations</CardTitle>
                    <AlertCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockStats.registrationsPending}</div>
                    <p className="text-xs text-muted-foreground">Requires review</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <p className="text-sm">New voter registration: Alice Brown</p>
                        <span className="text-xs text-muted-foreground ml-auto">2 min ago</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <p className="text-sm">Vote cast in Presidential Election</p>
                        <span className="text-xs text-muted-foreground ml-auto">5 min ago</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <p className="text-sm">Candidate added: Mike Davis</p>
                        <span className="text-xs text-muted-foreground ml-auto">1 hour ago</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Election Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockElections.map((election) => (
                        <div key={election.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                          <div>
                            <p className="font-medium">{election.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {election.totalVotes} votes • {election.candidates} candidates
                            </p>
                          </div>
                          <Badge variant={election.status === "active" ? "default" : "secondary"}>
                            {election.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Elections Tab */}
            <TabsContent value="elections" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Election Management</h2>
                <Dialog open={isAddElectionOpen} onOpenChange={setIsAddElectionOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Election
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create New Election</DialogTitle>
                      <DialogDescription>Set up a new election with candidates and voting period.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="election-title">Election Title</Label>
                        <Input
                          id="election-title"
                          value={newElection.title}
                          onChange={(e) => setNewElection({ ...newElection, title: e.target.value })}
                          placeholder="e.g., Presidential Election 2024"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="election-description">Description</Label>
                        <Textarea
                          id="election-description"
                          value={newElection.description}
                          onChange={(e) => setNewElection({ ...newElection, description: e.target.value })}
                          placeholder="Brief description of the election"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="start-date">Start Date</Label>
                          <Input
                            id="start-date"
                            type="date"
                            value={newElection.startDate}
                            onChange={(e) => setNewElection({ ...newElection, startDate: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="end-date">End Date</Label>
                          <Input
                            id="end-date"
                            type="date"
                            value={newElection.endDate}
                            onChange={(e) => setNewElection({ ...newElection, endDate: e.target.value })}
                          />
                        </div>
                      </div>
                      <Button onClick={handleAddElection} className="w-full">
                        Create Election
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid gap-6">
                {mockElections.map((election) => (
                  <Card key={election.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            {election.title}
                            <Badge variant={election.status === "active" ? "default" : "secondary"}>
                              {election.status}
                            </Badge>
                          </CardTitle>
                          <CardDescription>
                            {election.startDate} to {election.endDate}
                          </CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-2xl font-bold text-blue-600">{election.totalVotes}</p>
                          <p className="text-sm text-muted-foreground">Total Votes</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-green-600">{election.candidates}</p>
                          <p className="text-sm text-muted-foreground">Candidates</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-purple-600">
                            {election.totalVotes > 0
                              ? Math.round((election.totalVotes / mockStats.totalVoters) * 100)
                              : 0}
                            %
                          </p>
                          <p className="text-sm text-muted-foreground">Turnout</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Candidates Tab */}
            <TabsContent value="candidates" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Candidate Management</h2>
                <Dialog open={isAddCandidateOpen} onOpenChange={setIsAddCandidateOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Candidate
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Candidate</DialogTitle>
                      <DialogDescription>Add a candidate to an existing election.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="candidate-name">Full Name</Label>
                        <Input
                          id="candidate-name"
                          value={newCandidate.name}
                          onChange={(e) => setNewCandidate({ ...newCandidate, name: e.target.value })}
                          placeholder="Enter candidate's full name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="candidate-party">Political Party</Label>
                        <Input
                          id="candidate-party"
                          value={newCandidate.party}
                          onChange={(e) => setNewCandidate({ ...newCandidate, party: e.target.value })}
                          placeholder="e.g., Democratic Party"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="candidate-position">Position</Label>
                        <Input
                          id="candidate-position"
                          value={newCandidate.position}
                          onChange={(e) => setNewCandidate({ ...newCandidate, position: e.target.value })}
                          placeholder="e.g., President, Mayor"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="candidate-election">Election</Label>
                        <Select
                          value={newCandidate.electionId}
                          onValueChange={(value) => setNewCandidate({ ...newCandidate, electionId: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select election" />
                          </SelectTrigger>
                          <SelectContent>
                            {mockElections.map((election) => (
                              <SelectItem key={election.id} value={election.id.toString()}>
                                {election.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="candidate-bio">Biography</Label>
                        <Textarea
                          id="candidate-bio"
                          value={newCandidate.bio}
                          onChange={(e) => setNewCandidate({ ...newCandidate, bio: e.target.value })}
                          placeholder="Brief biography and qualifications"
                        />
                      </div>
                      <Button onClick={handleAddCandidate} className="w-full">
                        Add Candidate
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>All Candidates</CardTitle>
                  <CardDescription>Manage candidates across all elections</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Party</TableHead>
                        <TableHead>Position</TableHead>
                        <TableHead>Votes</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockCandidates.map((candidate) => (
                        <TableRow key={candidate.id}>
                          <TableCell className="font-medium">{candidate.name}</TableCell>
                          <TableCell>{candidate.party}</TableCell>
                          <TableCell>{candidate.position}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{candidate.votes} votes</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Voters Tab */}
            <TabsContent value="voters" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Voter Management</h2>
                <div className="flex gap-2">
                  <Input placeholder="Search voters..." className="w-64" />
                  <Button variant="outline">Export Data</Button>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Registered Voters</CardTitle>
                  <CardDescription>Manage voter registrations and verification status</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Registration Date</TableHead>
                        <TableHead>Voted</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockVoters.map((voter) => (
                        <TableRow key={voter.id}>
                          <TableCell className="font-medium">{voter.name}</TableCell>
                          <TableCell>{voter.email}</TableCell>
                          <TableCell>
                            <Badge variant={voter.status === "verified" ? "default" : "secondary"}>
                              {voter.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{voter.registrationDate}</TableCell>
                          <TableCell>
                            <Badge variant={voter.hasVoted ? "default" : "outline"}>
                              {voter.hasVoted ? "Yes" : "No"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              {voter.status === "pending" && <Button size="sm">Approve</Button>}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <h2 className="text-2xl font-bold">System Settings</h2>

              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Election Settings</CardTitle>
                    <CardDescription>Configure global election parameters</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Allow voter registration during elections</p>
                        <p className="text-sm text-muted-foreground">Permit new registrations while voting is active</p>
                      </div>
                      <Button variant="outline">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Require voter ID verification</p>
                        <p className="text-sm text-muted-foreground">Mandate ID verification for all voters</p>
                      </div>
                      <Button variant="outline">Configure</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                    <CardDescription>Manage system security and access controls</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Two-factor authentication</p>
                        <p className="text-sm text-muted-foreground">Require 2FA for admin accounts</p>
                      </div>
                      <Button variant="outline">Enable</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Audit logging</p>
                        <p className="text-sm text-muted-foreground">Log all administrative actions</p>
                      </div>
                      <Button variant="outline">Configure</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AuthGuard>
  )
}
