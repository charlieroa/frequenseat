import About from "@/containers/About";
import Footer from "@/containers/Footer";
import Hero from "@/containers/Hero";
import Navbar from "@/containers/Navbar";
import Numbers from "@/containers/Numbers";
import Partner from "@/containers/Partner";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Frequent Seat</title>
        <meta name="description" content="Music is our meeting place and we have a seat waiting for you." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div>
        <main>

          <Navbar />
          <Hero />
          <About />
          <Numbers />
          <Partner />

        </main>
        <Footer />
      </div>
    </>
  );
}
