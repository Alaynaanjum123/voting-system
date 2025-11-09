import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Database, ExternalLink, AlertTriangle } from "lucide-react"

export function DatabaseSetupNotice() {
  return (
    <Card className="border-orange-200 bg-orange-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-orange-900">
          <Database className="h-5 w-5" />
          Database Setup Required
        </CardTitle>
        <CardDescription className="text-orange-700">
          To enable full functionality, please set up a database integration
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Current Status</AlertTitle>
          <AlertDescription>
            The voting system is currently using local storage for demonstration purposes. For production use, please
            configure a database integration.
          </AlertDescription>
        </Alert>

        <div className="space-y-3">
          <h4 className="font-semibold text-orange-900">Setup Instructions:</h4>
          <ol className="list-decimal list-inside space-y-2 text-sm text-orange-800">
            <li>Go to Project Settings in the top right corner</li>
            <li>Navigate to the Integrations tab</li>
            <li>Add Supabase or Neon database integration</li>
            <li>Run the provided SQL scripts to set up the database schema</li>
            <li>Update the database connection in your code</li>
          </ol>
        </div>

        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="bg-white">
            <ExternalLink className="h-4 w-4 mr-2" />
            View SQL Scripts
          </Button>
          <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
            Setup Database
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
