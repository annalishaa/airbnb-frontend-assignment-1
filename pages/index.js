import Head from "next/head";
import Header from "../components/Header";
import Banner from "../components/Banner";
import ListingGrid from "../components/ListingGrid";
import LargeCard from "../components/LargeCard";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div>
      <Head>
        <title>Michele's Airbnb</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Top Navigation */}
      <Header />

      {/* Hero Section */}
      <Banner />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-8 sm:px-16">
        {/* PROPERTY LISTINGS GRID */}
        <section className="pt-6">
          <h2 className="text-4xl font-semibold pb-5">
            Places to stay
          </h2>

          {/* Airbnb-style grid with clickable cards + modal */}
          <ListingGrid />
        </section>

        {/* Promotional Card (kept for Airbnb feel) */}
        <LargeCard
          img="https://links.papareact.com/4cj"
          title="The Greatest Outdoors"
          description="Wishlists curated by Airbnb"
          buttonText="Get Inspired"
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
