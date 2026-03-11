import Banner from "@/components/Banner";
import Card from "@/components/Card";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f3f0ec] pb-10">
      <Banner />

      <section className="mx-auto mt-8 flex w-[95%] flex-wrap justify-center gap-10">
        <Card
          venueName="The Bloom Pavilion"
          imgSrc="/img/bloom.jpg"
        />
        <Card
          venueName="Spark Space"
          imgSrc="/img/sparkspace.jpg"
        />
        <Card
          venueName="The Grand Table"
          imgSrc="/img/grandtable.jpg"
        />
      </section>
    </main>
  );
}