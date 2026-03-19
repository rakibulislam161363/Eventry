import EvenDetails from "@/components/details/evenDetails"
import EvenVenu from "@/components/details/evenVenu"
import HeroSection from "@/components/details/heroSection"
import { getEventById } from "@/db/queres";
export async function generateMetadata({params}){
  const {id} = await params;
  const eventInfo = await getEventById(id);
  return{
    title: `Eventry - ${eventInfo?.name}`,
    description: eventInfo?.details,
    openGraph:{
      images:[eventInfo?.imageUrl]
    }
  }

}

export default async function eventDetailsPage({params}) {

  const {id} = await params;

  const eventInfo = await getEventById(id);
  console.log(eventInfo)
  return (
    <>
    <HeroSection eventInfo={eventInfo}/>
    <section className="container">
      <div className="grid grid-cols-5 gap-12 my-12">
        <EvenDetails details={eventInfo.details} swags={eventInfo.swags}/>
        <EvenVenu location={eventInfo?.location}/>
      </div>
      </section>
    </>
  )
}
