import Image from "next/image";
import ActionButton from "../actionButton";
import { getBlurData } from "@/utils/blur-genaretor";

export default async function HeroSection({ eventInfo }) {
  const { base64 } = await getBlurData(eventInfo?.imageUrl);
  const eventId = eventInfo?.id?.toString() || eventInfo?._id?.toString();
  const serializedInterestedIds =
    eventInfo?.interested_ids?.map((id) => id.toString()) || [];
  const serializedGoingIds = eventInfo.going_ids.map((id) => id.toString());
  return (
    <section className="container">
      <div className="bg-linear-to-b from-slate-200/20 to-slate-800/30">
        <Image
          width={900}
          height={900}
          src={eventInfo.imageUrl}
          alt="Event 1"
          className="h-112.5 mx-auto"
          placeholder="blur"
          blurDataURL={base64}
        />
      </div>

      <div className="flex items-end">
        <div className="flex-auto py-4">
          <h1 className="font-bold text-2xl">{eventInfo.name}</h1>
          <p className="text-[#9C9C9C] text-base mt-1">{eventInfo.location}</p>
          <div className="text-[#737373] text-sm mt-1">
            <span>{eventInfo.interested_ids.length}Interested</span>
            <span>|</span>
            <span>{eventInfo.going_ids.length}Going</span>
          </div>
        </div>

        <ActionButton
          goingUserIds={serializedGoingIds}
          eventId={eventId}
          interestedUserIds={serializedInterestedIds}
          formDetails={true}
        />
      </div>
    </section>
  );
}
