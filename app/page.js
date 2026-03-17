import Header from "@/components/landing/header";
import EventList from "@/components/landing/eventList";

export default async function Home() { 

  return (
    <section className="container">
    <Header />
    <EventList />
    </section>
  );
}
