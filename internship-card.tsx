import { InternshipCard } from '../internship-card'
import techCorpLogo from '@assets/generated_images/TechCorp_company_logo_cb0253ac.png'

export default function InternshipCardExample() {
  const handleClick = (role: string, company: string) => {
    console.log(`Clicked on ${role} at ${company}`)
  }

  return (
    <div className="p-4 space-y-4">
      <InternshipCard
        orgName="TechCorp Inc."
        roleTitle="Frontend Developer Intern"
        description="Join our dynamic team to build cutting-edge web applications using React, TypeScript, and modern tools. Work on real projects that impact thousands of users."
        location="Bengaluru, India"
        capacity={3}
        skillsRequired={["React", "TypeScript", "CSS", "JavaScript", "Git"]}
        logo={techCorpLogo}
        xsScore={87}
        matchedSkills={["react", "typescript", "javascript"]}
        onClick={() => handleClick("Frontend Developer Intern", "TechCorp Inc.")}
      />
      
      <InternshipCard
        orgName="DataFlow Analytics"
        roleTitle="Data Science Intern"
        description="Analyze large datasets, build predictive models, and create insights that drive business decisions. Perfect opportunity to work with Python, ML libraries, and cloud platforms."
        location="Remote"
        capacity={2}
        skillsRequired={["Python", "Machine Learning", "Pandas", "SQL", "Statistics"]}
        xsScore={72}
        matchedSkills={["python", "machine learning"]}
        onClick={() => handleClick("Data Science Intern", "DataFlow Analytics")}
      />
    </div>
  )
}