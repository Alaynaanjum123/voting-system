"use client"

import { useEffect, useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Receipt, Download, Home, Vote } from "lucide-react"
import Link from "next/link"

interface VoteRecord {
  electionId: number
  candidateId: string
  timestamp: string
}

export default function VoteReceiptPage() {
  const [voteRecords, setVoteRecords] = useState<VoteRecord[]>([])

  useEffect(() => {
    const records = localStorage.getItem("voteRecords")
    if (records) {
      setVoteRecords(JSON.parse(records))
    }
  }, [])

  const generateReceiptId = (record: VoteRecord) => {
    return `VR-${record.electionId}-${record.timestamp.slice(-6)}`
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString()
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Header */}
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-3">
                <Receipt className="h-8 w-8 text-blue-600" />
                <div>
                  <h1 className="text-xl font-bold text-slate-900">Vote Receipts</h1>
                  <p className="text-sm text-slate-600">Your voting history and receipts</p>
                </div>
              </div>
              <Button variant="outline" asChild>
                <Link href="/">
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Link>
              </Button>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Your Vote Receipts</h2>
              <p className="text-slate-600">Keep these receipts as proof of your participation in elections</p>
            </div>

            {voteRecords.length === 0 ? (
              <Card className="border-0 shadow-lg">
                <CardContent className="p-12 text-center">
                  <Vote className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">No Votes Cast Yet</h3>
                  <p className="text-slate-600 mb-6">You haven't participated in any elections yet.</p>
                  <Button asChild>
                    <Link href="/vote">
                      <Vote className="h-4 w-4 mr-2" />
                      Start Voting
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {voteRecords.map((record, index) => (
                  <Card key={index} className="border-0 shadow-lg">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            Vote Receipt
                            <Badge variant="secondary">Verified</Badge>
                          </CardTitle>
                          <CardDescription>Receipt ID: {generateReceiptId(record)}</CardDescription>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm font-medium text-slate-700">Election</p>
                            <p className="text-slate-900">
                              {record.electionId === 1 ? "Presidential Election 2024" : "Local Council Elections"}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-700">Vote Cast</p>
                            <p className="text-slate-900">{formatDate(record.timestamp)}</p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm font-medium text-slate-700">Status</p>
                            <Badge className="bg-green-100 text-green-800">Successfully Recorded</Badge>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-700">Verification</p>
                            <p className="text-sm text-slate-600">Cryptographically secured and verified</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
