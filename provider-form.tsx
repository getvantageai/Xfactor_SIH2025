import { ProviderForm } from '../provider-form'

export default function ProviderFormExample() {
  const handleSubmit = (data: any) => {
    console.log('Provider form submitted:', data)
    alert('Internship posted successfully!')
  }

  return (
    <div className="p-4">
      <ProviderForm 
        onSubmit={handleSubmit}
        isLoading={false}
      />
    </div>
  )
}