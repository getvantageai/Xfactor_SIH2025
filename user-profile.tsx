import { UserProfile } from '../user-profile'
import femaleEngineerAvatar from '@assets/generated_images/Professional_female_engineer_avatar_cd313c0c.png'
import maleDataScientistAvatar from '@assets/generated_images/Professional_male_data_scientist_avatar_2e2202bc.png'

export default function UserProfileExample() {
  const handleClick = (name: string) => {
    console.log(`Clicked on ${name}'s profile`)
  }

  return (
    <div className="p-4 space-y-4">
      <UserProfile
        name="Riya Sharma"
        email="riya.sharma@example.com"
        location="Bengaluru, India"
        degree="B.Tech Computer Science"
        skills={["React", "Node.js", "Python", "Machine Learning", "PostgreSQL"]}
        avatar={femaleEngineerAvatar}
        xsScore={87}
        onClick={() => handleClick("Riya Sharma")}
      />
      
      <UserProfile
        name="Arjun Patel"
        email="arjun.patel@example.com"
        location="Mumbai, India"
        degree="M.Sc Data Science"
        skills={["Python", "TensorFlow", "SQL", "R", "Statistics", "Deep Learning"]}
        avatar={maleDataScientistAvatar}
        xsScore={72}
        onClick={() => handleClick("Arjun Patel")}
      />
    </div>
  )
}