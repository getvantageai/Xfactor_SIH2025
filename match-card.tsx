import { MatchCard } from '../match-card'
import femaleEngineerAvatar from '@assets/generated_images/Professional_female_engineer_avatar_cd313c0c.png'
import uxDesignerAvatar from '@assets/generated_images/Professional_UX_designer_avatar_2336df1b.png'

export default function MatchCardExample() {
  const handleViewDetails = (applicant: string) => {
    console.log(`View details for ${applicant}`)
  }

  return (
    <div className="p-4 space-y-4">
      <MatchCard
        applicantName="Riya Sharma"
        applicantAvatar={femaleEngineerAvatar}
        roleName="Frontend Developer"
        companyName="TechCorp Inc."
        xsScore={87}
        matchedSkills={["React", "TypeScript", "CSS", "JavaScript"]}
        totalSkills={6}
        onViewDetails={() => handleViewDetails("Riya Sharma")}
      />
      
      <MatchCard
        applicantName="Priya Desai"
        applicantAvatar={uxDesignerAvatar}
        roleName="UX Designer"
        companyName="Design Studios"
        xsScore={72}
        matchedSkills={["Figma", "User Research", "Prototyping"]}
        totalSkills={8}
        onViewDetails={() => handleViewDetails("Priya Desai")}
      />
      
      <MatchCard
        applicantName="Rahul Mehta"
        roleName="Backend Developer"
        companyName="Server Solutions"
        xsScore={45}
        matchedSkills={["Node.js", "PostgreSQL"]}
        totalSkills={7}
        onViewDetails={() => handleViewDetails("Rahul Mehta")}
      />
    </div>
  )
}