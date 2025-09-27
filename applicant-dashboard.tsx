import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { InternshipCard } from "@/components/internship-card"
import { XScoreCard } from "@/components/xs-score-card"
import { ExplainabilityPanel } from "@/components/explainability-panel"
import { User, TrendingUp, Clock, Star } from "lucide-react"
import techCorpLogo from '@assets/generated_images/TechCorp_company_logo_cb0253ac.png'

export default function ApplicantDashboard() {
  const [selectedMatch, setSelectedMatch] = useState<any>(null)

  // todo: remove mock functionality - replace with real data
  const mockApplicantData = {
    name: "Riya Sharma",
    email: "riya.sharma@example.com",
    totalApplications: 12,
    matchesFound: 8,
    avgXScore: 73,
    topScore: 87
  }

  const mockMatches = [
    {
      orgName: "TechCorp Inc.",
      roleTitle: "Frontend Developer Intern",
      description: "Join our dynamic team to build cutting-edge web applications using React, TypeScript, and modern tools.",
      location: "Bengaluru, India",
      capacity: 3,
      skillsRequired: ["React", "TypeScript", "CSS", "JavaScript", "Git"],
      logo: techCorpLogo,
      xsScore: 87,
      matchedSkills: ["react", "typescript", "javascript"]
    },
    {
      orgName: "DataFlow Analytics",
      roleTitle: "Data Science Intern",
      description: "Analyze large datasets, build predictive models, and create insights that drive business decisions.",
      location: "Remote",
      capacity: 2,
      skillsRequired: ["Python", "Machine Learning", "Pandas", "SQL", "Statistics"],
      xsScore: 75,
      matchedSkills: ["python", "machine learning"]
    },
    {
      orgName: "Design Studios",
      roleTitle: "UX Design Intern",
      description: "Create beautiful, user-centered designs for web and mobile applications.",
      location: "Mumbai, India",
      capacity: 2,
      skillsRequired: ["Figma", "User Research", "Prototyping", "Adobe XD"],
      xsScore: 62,
      matchedSkills: ["figma", "prototyping"]
    },
    {
      orgName: "StartupCorp",
      roleTitle: "Full Stack Developer Intern",
      description: "Work on both frontend and backend technologies in a fast-paced startup environment.",
      location: "Hyderabad, India",
      capacity: 1,
      skillsRequired: ["React", "Node.js", "MongoDB", "Express", "JavaScript"],
      xsScore: 58,
      matchedSkills: ["react", "node.js", "javascript"]
    }
  ]

  const handleViewDetails = (roleTitle: string) => {
    const match = mockMatches.find(m => m.roleTitle === roleTitle)
    setSelectedMatch({
      ...match,
      explainability: {
        xsScore: match?.xsScore || 0,
        breakdown: {
          embedding: Math.floor((match?.xsScore || 0) * 0.6),
          skills: Math.floor((match?.xsScore || 0) * 0.9),
          psych: Math.floor((match?.xsScore || 0) * 0.8)
        },
        matchedSkills: match?.matchedSkills || [],
        keywordMatches: ["web development", "frontend", "user interface", "modern frameworks"],
        psychAlignment: {
          score: Math.floor((match?.xsScore || 0) * 0.8),
          details: "Good alignment with company culture and role requirements based on your profile analysis."
        }
      }
    })
  }

  return (
    <div className="p-6 space-y-6" data-testid="applicant-dashboard">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <User className="h-6 w-6 text-primary" />
            My Matches
          </h1>
          <p className="text-muted-foreground">
            Welcome back, {mockApplicantData.name}! Here are your personalized internship matches.
          </p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Applications</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockApplicantData.totalApplications}</div>
            <p className="text-xs text-muted-foreground">
              Total submitted
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Matches Found</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockApplicantData.matchesFound}</div>
            <p className="text-xs text-muted-foreground">
              AI recommendations
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg XS Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockApplicantData.avgXScore}</div>
            <p className="text-xs text-muted-foreground">
              Match quality
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Score</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{mockApplicantData.topScore}</div>
            <p className="text-xs text-muted-foreground">
              Best match
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Internship Matches */}
        <div className="lg:col-span-2 space-y-4">
          <Tabs defaultValue="recommended" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="recommended">Recommended</TabsTrigger>
              <TabsTrigger value="applied">Applied</TabsTrigger>
              <TabsTrigger value="saved">Saved</TabsTrigger>
            </TabsList>
            
            <TabsContent value="recommended" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">AI-Recommended Matches</h3>
                <Badge variant="secondary">{mockMatches.length} matches</Badge>
              </div>
              
              {mockMatches.map((match, index) => (
                <div key={index} className="relative">
                  <InternshipCard
                    orgName={match.orgName}
                    roleTitle={match.roleTitle}
                    description={match.description}
                    location={match.location}
                    capacity={match.capacity}
                    skillsRequired={match.skillsRequired}
                    logo={match.logo}
                    xsScore={match.xsScore}
                    matchedSkills={match.matchedSkills}
                    onClick={() => handleViewDetails(match.roleTitle)}
                  />
                  <div className="absolute top-4 right-16 z-10">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        console.log(`Viewing details for ${match.roleTitle}`)
                        handleViewDetails(match.roleTitle)
                      }}
                      data-testid="button-view-match"
                    >
                      View Match
                    </Button>
                  </div>
                </div>
              ))}
            </TabsContent>
            
            <TabsContent value="applied" className="space-y-4">
              <div className="text-center py-8">
                <p className="text-muted-foreground">No applications yet. Apply to recommended internships to see them here.</p>
              </div>
            </TabsContent>
            
            <TabsContent value="saved" className="space-y-4">
              <div className="text-center py-8">
                <p className="text-muted-foreground">No saved internships yet. Save interesting opportunities to review later.</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right: Match Details */}
        <div className="space-y-4">
          {selectedMatch ? (
            <ExplainabilityPanel {...selectedMatch.explainability} />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Match Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Click on any internship to see detailed AI analysis of why it matches your profile, 
                  including skill overlaps and compatibility scores.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" size="sm" className="w-full justify-start">
                Update Profile
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                Add Skills
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                Search More Roles
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}