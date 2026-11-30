import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center mx-auto min-h-screen space-y-40">
      <section>
        <h1>Report Missing Pet</h1>
        <p className="p-page">Click the following button to report your missing pet in FindMyPet</p>
        <Link className="home-link-btn" href="/report-pet">Report Pet</Link>
      </section>

      <section>
        <h1>Help Find Lost Pets In Your Area</h1>
        <p className="p-page">Click the following button to browse reported cases in FindMyPet</p>
        <Link className="home-link-btn" href="/lost-pet-gallery?species=All&status=Lost&sex=All&state=All&city=&zipcode=&petName=&petID=&sortBy=Most+recently+reported">Go to Gallery</Link>
      </section>
    </div>
  );
}
