import { SkillTags } from '../skill-tags'

export default function SkillTagsExample() {
  const skills = ["React", "TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "AWS", "GraphQL"]
  const highlightedSkills = ["react", "typescript", "node.js"]

  return (
    <div className="p-4 space-y-4">
      <div>
        <h3 className="font-medium mb-2">Default Skills</h3>
        <SkillTags skills={skills} />
      </div>
      
      <div>
        <h3 className="font-medium mb-2">With Highlighted Skills</h3>
        <SkillTags 
          skills={skills} 
          highlightedSkills={highlightedSkills}
        />
      </div>
      
      <div>
        <h3 className="font-medium mb-2">Limited Display (5 max)</h3>
        <SkillTags 
          skills={skills} 
          maxDisplay={5}
        />
      </div>
    </div>
  )
}