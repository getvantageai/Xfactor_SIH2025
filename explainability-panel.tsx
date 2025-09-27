import { ExplainabilityPanel } from '../explainability-panel'

export default function ExplainabilityPanelExample() {
  return (
    <div className="p-4 max-w-lg">
      <ExplainabilityPanel
        xsScore={87}
        breakdown={{
          embedding: 78,
          skills: 92,
          psych: 85
        }}
        matchedSkills={["React", "TypeScript", "Node.js", "PostgreSQL", "Git"]}
        keywordMatches={["web development", "frontend", "user interface", "responsive design"]}
        psychAlignment={{
          score: 85,
          details: "Strong alignment in problem-solving approach, teamwork orientation, and attention to detail. High compatibility for collaborative development environments."
        }}
      />
    </div>
  )
}