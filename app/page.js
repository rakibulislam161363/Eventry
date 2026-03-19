import Header from "@/components/landing/header";
import EventList from "@/components/landing/eventList";
import { Suspense } from "react";
import Loading from "@/components/Loading";
export default async function Home({searchParams}) { 
 const {query} = await searchParams;
  return (
    <section className="container">
    <Header />
    <Suspense key={query} fallback={<Loading />}>
    <EventList query={query} />
     </Suspense>
    </section>
  );
}
