import Navbar from "@/components/layouts/navbar";
import Footer from "@/components/layouts/footer";
import { LandingPage } from "@/features/landing-page";

export default function Home() {
  return (
    <>
      <Navbar />
      <LandingPage />
      <Footer />
    </>
  );
}
