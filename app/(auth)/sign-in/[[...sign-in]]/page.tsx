import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
    <section>
      <h1>Sign In To FindMyPet</h1>
      <SignIn />
    </section>
  )
}