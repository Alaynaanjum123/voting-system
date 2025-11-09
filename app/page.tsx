import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Quote, Users, BarChart3, Facebook, Twitter, Instagram, Linkedin, Vote, Shield, UserCheck } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Vote className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-slate-900">VoteSecure</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
                Home
              </Link>
              <Link href="#about" className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
                About Us
              </Link>
              <Link href="#results" className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
                Results
              </Link>
              <Link href="/contact" className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
                Contact Us
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" asChild>
                <Link href="/login">
                  <UserCheck className="h-4 w-4 mr-2" />
                  User Login
                </Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/admin">
                  <Shield className="h-4 w-4 mr-2" />
                  Admin Login
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Quote Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-8">
            <Quote className="h-12 w-12 text-blue-600" />
            <Badge variant="secondary" className="text-sm font-medium">
              Democracy in Action
            </Badge>
          </div>

          <blockquote className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
            "The ballot is stronger than the bullet"
          </blockquote>

          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Empowering citizens to shape their future through secure, transparent, and accessible digital voting
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-3">
              Start Voting
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-3 bg-transparent">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <Users className="h-10 w-10 text-blue-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">About VoteSecure</h2>
            </div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We are committed to revolutionizing the democratic process through cutting-edge technology, ensuring every
              vote counts and every voice is heard.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Secure & Transparent</h3>
                <p className="text-slate-600">
                  Advanced encryption and blockchain technology ensure your vote is protected and verifiable.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <UserCheck className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Easy Access</h3>
                <p className="text-slate-600">
                  User-friendly interface designed for citizens of all ages and technical backgrounds.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BarChart3 className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Real-time Results</h3>
                <p className="text-slate-600">
                  Instant vote counting and transparent result reporting for complete accountability.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <BarChart3 className="h-10 w-10 text-blue-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Election Results</h2>
            </div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Transparent and real-time election results powered by secure digital infrastructure
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Current Elections</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                    <span className="font-medium text-slate-900">Presidential Election 2024</span>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-slate-100 rounded-lg">
                    <span className="font-medium text-slate-700">Local Council Elections</span>
                    <Badge variant="secondary">Upcoming</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Participation Stats</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-700">Voter Turnout</span>
                      <span className="font-bold text-blue-600">78.5%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div className="bg-blue-600 h-3 rounded-full" style={{ width: "78.5%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-700">Registered Voters</span>
                      <span className="font-bold text-green-600">2.4M</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div className="bg-green-600 h-3 rounded-full" style={{ width: "95%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-20 px-4 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Stay Connected</h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Follow us on social media for the latest updates on elections, voting procedures, and democratic initiatives
          </p>

          <div className="flex justify-center gap-6">
            <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Facebook className="h-6 w-6 mr-3" />
              Facebook
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Twitter className="h-6 w-6 mr-3" />
              Twitter
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Instagram className="h-6 w-6 mr-3" />
              Instagram
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Linkedin className="h-6 w-6 mr-3" />
              LinkedIn
            </Button>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-700">
            <p className="text-slate-400">© 2024 VoteSecure. Empowering democracy through technology.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
