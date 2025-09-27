import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UserProfile } from "@/components/user-profile"
import { XScoreCard } from "@/components/xs-score-card"
import { ExplainabilityPanel } from "@/components/explainability-panel"
import { Building2, Users, TrendingUp, Clock, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import femaleEngineerAvatar from '@assets/generated_images/Professional_female_engineer_avatar_cd313c0c.png'
import maleDataScientistAvatar from '@assets/generated_images/Professional_male_data_scientist_avatar_2e2202bc.png'
import uxDesignerAvatar from '@assets/generated_images/Professional_UX_designer_avatar_2336df1b.png'

export default function ProviderDashboard() {
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")

  // todo: remove mock functionality - replace with real data
  const mockProviderData = {
    companyName: "TechCorp Inc.",
    activePostings: 5,
    totalCandidates: 89,
    avgXScore: 68,
    topMatches: 12
  }

  const mockCandidates = [
    {
      name: "Riya Sharma",
      email: "riya.sharma@example.com",
      location: "Bengaluru, India",
      degree: "B.Tech Computer Science",
      skills: ["React", "TypeScript", "Node.js", "Python", "PostgreSQL"],
      avatar: femaleEngineerAvatar,
      xsScore: 87,
      appliedRole: "Frontend Developer Intern"
    },
    {
      name: "Arjun Patel", 
      email: "arjun.patel@example.com",
      location: "Mumbai, India",
      degree: "M.Sc Data Science",
      skills: ["Python", "TensorFlow", "SQL", "R", "Statistics", "Deep Learning"],
      avatar: maleDataScientistAvatar,
      xsScore: 82,
      appliedRole: "Data Science Intern"
    },
    {
      name: "Priya Desai",
      email: "priya.desai@example.com", 
      location: "Pune, India",
      degree: "B.Des Interaction Design",
      skills: ["Figma", "User Research", "Prototyping", "Adobe XD", "Usability Testing"],
      avatar: uxDesignerAvatar,
      xsScore: 78,
      appliedRole: "UX Design Intern"
    },
    {
      name: "Rohit Kumar",
      email: "rohit.kumar@example.com",
      location: "Delhi, India", 
      degree: "B.Tech Information Technology",
      skills: ["Java", "Spring Boot", "MySQL", "Docker", "Kubernetes"],
      xsScore: 65,
      appliedRole: "Backend Developer Intern"
    },
    {
      name: "Ananya Singh",
      email: "ananya.singh@example.com",
      location: "Hyderabad, India",
      degree: "BCA",
      skills: ["JavaScript", "React", "CSS", "HTML", "Git"],
      xsScore: 58,
      appliedRole: "Frontend Developer Intern"
    }
  ]

  const handleViewCandidate = (name: string) => {
    const candidate = mockCandidates.find(c => c.name === name)
    setSelectedCandidate({
      ...candidate,
      explainability: {
        xsScore: candidate?.xsScore || 0,
        breakdown: {
          embedding: Math.floor((candidate?.xsScore || 0) * 0.7),
          skills: Math.floor((candidate?.xsScore || 0) * 0.85),
          psych: Math.floor((candidate?.xsScore || 0) * 0.75)
        },
        matchedSkills: candidate?.skills.slice(0, 3) || [],
        keywordMatches: ["web development", "frontend", "user interface", "responsive design"],
        psychAlignment: {
          score: Math.floor((candidate?.xsScore || 0) * 0.8),
          details: "Strong cultural fit based on profile analysis and experience indicators."
        }
      }
    })
  }

  const filteredCandidates = mockCandidates.filter(candidate =>
    candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    candidate.appliedRole.toLowerCase().includes(searchTerm.toLowerCase()) ||
    candidate.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className="p-6 space-y-6" data-testid="provider-dashboard">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Building2 className="h-6 w-6 text-primary" />
            Candidate Pipeline
          </h1>
          <p className="text-muted-foreground">
            Welcome, {mockProviderData.companyName}! Manage your internship candidates and matches.
          </p>
        </div>
        <Button data-testid="button-post-internship">
          <Building2 className="h-4 w-4 mr-2" />
          Post New Role
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Postings</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockProviderData.activePostings}</div>
            <p className="text-xs text-muted-foreground">
              Open positions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Candidates</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockProviderData.totalCandidates}</div>
            <p className="text-xs text-muted-foreground">
              In pipeline
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Match Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockProviderData.avgXScore}</div>
            <p className="text-xs text-muted-foreground">
              Quality threshold
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Matches</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{mockProviderData.topMatches}</div>
            <p className="text-xs text-muted-foreground">
              XS Score &gt; 70
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Candidates List */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Candidate Pool
                </CardTitle>
                <Badge variant="secondary">{filteredCandidates.length} candidates</Badge>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search candidates by name, role, or skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-candidates"
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs defaultValue="all" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="top">Top Matches</TabsTrigger>
                  <TabsTrigger value="new">New</TabsTrigger>
                  <TabsTrigger value="shortlisted">Shortlisted</TabsTrigger>
                </TabsList>
                
                <TabsContent value="all" className="space-y-4 mt-4">
                  {filteredCandidates.map((candidate, index) => (
                    <UserProfile
                      key={index}
                      name={candidate.name}
                      email={candidate.email}
                      location={candidate.location}
                      degree={candidate.degree}
                      skills={candidate.skills}
                      avatar={candidate.avatar}
                      xsScore={candidate.xsScore}
                      onClick={() => handleViewCandidate(candidate.name)}
                    />
                  ))}
                </TabsContent>
                
                <TabsContent value="top" className="space-y-4 mt-4">
                  {filteredCandidates
                    .filter(c => c.xsScore >= 70)
                    .map((candidate, index) => (
                      <UserProfile
                        key={index}
                        name={candidate.name}
                        email={candidate.email}
                        location={candidate.location}
                        degree={candidate.degree}
                        skills={candidate.skills}
                        avatar={candidate.avatar}
                        xsScore={candidate.xsScore}
                        onClick={() => handleViewCandidate(candidate.name)}
                      />
                    ))}
                </TabsContent>
                
                <TabsContent value="new" className="space-y-4 mt-4">
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No new candidates today.</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="shortlisted" className="space-y-4 mt-4">
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No shortlisted candidates yet.</p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Right: Candidate Details */}
        <div className="space-y-4">
          {selectedCandidate ? (
            <ExplainabilityPanel {...selectedCandidate.explainability} />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Candidate Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Click on any candidate to see detailed AI analysis of their match with your internship roles, 
                  including skills assessment and cultural fit.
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
                Bulk Export Candidates
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                Schedule Interviews
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                Send Messages
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm">
                <p className="font-medium">High-scoring match</p>
                <p className="text-muted-foreground text-xs">Riya Sharma • XS: 87 • 1 hour ago</p>
              </div>
              <div className="text-sm">
                <p className="font-medium">New application</p>
                <p className="text-muted-foreground text-xs">Frontend Developer role • 3 hours ago</p>
              </div>
              <div className="text-sm">
                <p className="font-medium">Interview scheduled</p>
                <p className="text-muted-foreground text-xs">Arjun Patel • Tomorrow 2 PM</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}