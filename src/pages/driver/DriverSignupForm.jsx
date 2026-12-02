import UploadBox from '../../componentes/ui/UploadBox'

export default function DriverSignupForm() {
  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-bold">Sign up as a driver</h1>

      <div className="grid grid-cols-2 gap-4">
        <UploadBox title="Click to upload license" hint="JPG or PNG, max 5MB" />
        <UploadBox title="Click to upload ID photo" hint="JPG or PNG, max 5MB" />
      </div>
    </div>
  )
}
