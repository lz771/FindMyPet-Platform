import { SignUp } from '@clerk/nextjs'

export default function Page() {
  return (
    <section>
      <h1>Create FindMyPet Account</h1>
      <SignUp />
    </section>
  )
}