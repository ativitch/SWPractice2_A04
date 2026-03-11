import Image from "next/image";

type CardProps = {
  venueName: string;
  imgSrc: string;
};

export default function Card({ venueName, imgSrc }: CardProps) {
  return (
    <div className="w-72 overflow-hidden rounded bg-white shadow-md">
      <div className="relative h-40 w-full">
        <Image
          src={imgSrc}
          alt={venueName}
          fill
          className="object-cover"
        />
      </div>

      <div className="px-3 pt-3 h-32">
        <h2 className="text-base text-gray-800">{venueName}</h2>
      </div>
    </div>
  );
}