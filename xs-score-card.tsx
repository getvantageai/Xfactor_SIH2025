import { XScoreCard } from '../xs-score-card'

export default function XScoreCardExample() {
  return (
    <div className="p-4 space-y-4">
      <XScoreCard
        score={85}
        title="Frontend Developer Match"
        subtitle="TechCorp Inc."
        showDetails={true}
        breakdown={{
          embedding: 78,
          skills: 92,
          psych: 85
        }}
      />
      <XScoreCard
        score={62}
        title="Data Analyst Position"
        subtitle="Analytics Corp"
      />
      <XScoreCard
        score={34}
        title="Backend Developer"
        subtitle="Server Solutions Ltd"
      />
    </div>
  )
}