import Navbar from "@/containers/Navbar";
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

          <Navbar/>


        </main>
        <footer >
        
        </footer>
      </div>
    </>
  );
}
