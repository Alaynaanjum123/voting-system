import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Home, LogIn } from "lucide-react"
import Link from "next/link"

export default function RegistrationSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <Card className="border-0 shadow-xl max-w-md w-full">
        <CardHeader className="text-center pb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-slate-900">Registration Complete!</CardTitle>
          <CardDescription className="text-slate-600">
            Your voter registration has been successfully submitted
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="bg-green-50 p-6 rounded-lg text-center">
            <h3 className="font-semibold text-green-900 mb-2">What happens next?</h3>
            <ul className="text-sm text-green-800 space-y-1">
              <li>• Your registration will be reviewed within 5-7 business days</li>
              <li>• You'll receive a confirmation email once approved</li>
              <li>• You can then log in and participate in elections</li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <Button asChild className="w-full">
              <Link href="/login">
                <LogIn className="h-4 w-4 mr-2" />
                Go to Login
              </Link>
            </Button>
            <Button variant="outline" asChild className="w-full bg-transparent">
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
