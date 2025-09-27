import { ApplicantForm } from '../applicant-form'

export default function ApplicantFormExample() {
  const handleSubmit = (data: any) => {
    console.log('Applicant form submitted:', data)
    alert('Profile created successfully!')
  }

  return (
    <div className="p-4">
      <ApplicantForm 
        onSubmit={handleSubmit}
        isLoading={false}
      />
    </div>
  )
}