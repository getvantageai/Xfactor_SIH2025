import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { XScoreCard } from "@/components/xs-score-card"
import { MatchCard } from "@/components/match-card"
import { UserProfile } from "@/components/user-profile"
import { InternshipCard } from "@/components/internship-card"
import { ExplainabilityPanel } from "@/components/explainability-panel"
import { Brain, Users, Building2, TrendingUp, Zap } from "lucide-react"
import femaleEngineerAvatar from '@assets/generated_images/Professional_female_engineer_avatar_cd313c0c.png'
import maleDataScientistAvatar from '@assets/generated_images/Professional_male_data_scientist_avatar_2e2202bc.png'
import uxDesignerAvatar from '@assets/generated_images/Professional_UX_designer_avatar_2336df1b.png'
import techCorpLogo from '@assets/generated_images/TechCorp_company_logo_cb0253ac.png'

export default function Dashboard() {
  const [selectedMatch, setSelectedMatch] = useState<any>(null)

  // todo: remove mock functionality - replace with real data
  const mockStats = {
    totalApplicants: 247,
    totalInternships: 38,
    totalMatches: 1543,
    avgXScore: 67
  }

  const mockTopMatches = [
    {
      applicantName: "Riya Sharma",
      applicantAvatar: femaleEngineerAvatar,
      roleName: "Frontend Developer",
      companyName: "TechCorp Inc.",
      xsScore: 87,
      matchedSkills: ["React", "TypeScript", "CSS", "JavaScript"],
      totalSkills: 6
    },
    {
      applicantName: "Arjun Patel", 
      applicantAvatar: maleDataScientistAvatar,
      roleName: "Data Scientist",
      companyName: "DataFlow Analytics",
      xsScore: 82,
      matchedSkills: ["Python", "Machine Learning", "Statistics"],
      totalSkills: 7
    },
    {
      applicantName: "Priya Desai",
      applicantAvatar: uxDesignerAvatar,
      roleName: "UX Designer", 
      companyName: "Design Studios",
      xsScore: 78,
      matchedSkills: ["Figma", "User Research", "Prototyping"],
      totalSkills: 8
    }
  ]

  const handleViewDetails = (applicant: string) => {
    const match = mockTopMatches.find(m => m.applicantName === applicant)
    setSelectedMatch({
      ...match,
      explainability: {
        xsScore: match?.xsScore || 0,
        breakdown: {
          embedding: 78,
          skills: 92,
          psych: 85
        },
        matchedSkills: match?.matchedSkills || [],
        keywordMatches: ["web development", "frontend", "user interface", "responsive design"],
        psychAlignment: {
          score: 85,
          details: "Strong alignment in problem-solving approach and teamwork orientation."
        }
      }
    })
  }

  return (
    <div className="p-6 space-y-6" data-testid="dashboard">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" />
            Xfactor Dashboard
          </h1>
          <p className="text-muted-foreground">AI-powered internship matching analytics</p>
        </div>
        <Button data-testid="button-run-matching">
          <Zap className="h-4 w-4 mr-2" />
          Run Matching
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Applicants</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalApplicants}</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Internships</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalInternships}</div>
            <p className="text-xs text-muted-foreground">
              +3 new this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Matches</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalMatches}</div>
            <p className="text-xs text-muted-foreground">
              Generated by AI
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg XS Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.avgXScore}</div>
            <p className="text-xs text-muted-foreground">
              Quality matching
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Top Matches */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Top Matches Today
                <Badge variant="secondary">{mockTopMatches.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockTopMatches.map((match, index) => (
                <MatchCard
                  key={index}
                  applicantName={match.applicantName}
                  applicantAvatar={match.applicantAvatar}
                  roleName={match.roleName}
                  companyName={match.companyName}
                  xsScore={match.xsScore}
                  matchedSkills={match.matchedSkills}
                  totalSkills={match.totalSkills}
                  onViewDetails={() => handleViewDetails(match.applicantName)}
                />
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right: Details Panel */}
        <div className="space-y-4">
          {selectedMatch ? (
            <ExplainabilityPanel {...selectedMatch.explainability} />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Match Details</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Click "Details" on any match to see the AI explanation of why this candidate 
                  was matched with this internship.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm">
                <p className="font-medium">New applicant registered</p>
                <p className="text-muted-foreground text-xs">Ravi Kumar • 2 hours ago</p>
              </div>
              <div className="text-sm">
                <p className="font-medium">Internship posted</p>
                <p className="text-muted-foreground text-xs">Backend Developer at StartupCorp • 4 hours ago</p>
              </div>
              <div className="text-sm">
                <p className="font-medium">High-scoring match found</p>
                <p className="text-muted-foreground text-xs">XS: 94 • 6 hours ago</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}