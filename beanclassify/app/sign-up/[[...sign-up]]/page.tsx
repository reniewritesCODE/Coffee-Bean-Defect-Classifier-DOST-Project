import { SignUp } from '@clerk/nextjs'

export default function SignUpPage() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-screen bg-neutral-50">
      <div className="flex flex-col items-center gap-6">
        {/* <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <img src="/coffe_logo.png" alt="BeanClassifier" className="w-8 h-8" />
            <span className="font-bold text-xl text-neutral-900">BeanClassifier</span>
          </div>
          <p className="text-sm text-neutral-500">Create an account to get started</p>
        </div> */}
        <SignUp />
      </div>
    </div>
  )
}