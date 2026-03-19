import Image from "next/image";
import Link from "next/link";
import ActionButton from "../actionButton";
import EventSchemaScript from "../meta/eventScremaScript";

export default function EventCard({ event }) {
  // MongoDB ObjectId বা Buffer থাকলে সেটিকে String-এ কনভার্ট করে নেওয়া হচ্ছে
  const eventId = event?.id?.toString() || event?._id?.toString();
  
  // interested_ids অ্যারারেটি স্ট্রিংয়ে রূপান্তর করা হচ্ছে যেন Client Component-এ পাঠানো যায়
  const serializedInterestedIds = event?.interested_ids?.map(id => id.toString()) || [];

  const serializedGoingIds = event?.going_ids?.map(id => id.toString()) || [];
  
  return (
    <div className="overflow-hidden rounded-md bg-[#242526]">
      <EventSchemaScript event={event}/>
      <Image 
        width={500} 
        height={400} 
        src={event.imageUrl} 
        alt={event.name} 
        className="w-full" 
      />

      <div className="p-3">
        <Link href={`/details/${eventId}`} className="font-bold text-lg">
          {event.name}
        </Link>
        <p className="text-[#9C9C9C] text-sm mt-1">{event.location}</p>
        
        <div className="text-[#737373] text-sm mt-1">
          <span>{event.interested_ids?.length || 0} interested</span>
          <span className="mx-1">|</span>
          <span>{event.going_ids?.length || 0} going</span>
        </div>

        {/* এখানে serialized ডাটা পাস করা হচ্ছে */}
        <ActionButton 
          eventId={eventId} 
          interestedUserIds={serializedInterestedIds} 
          goingUserIds={serializedGoingIds}
        />
      </div>
    </div>
  );
}