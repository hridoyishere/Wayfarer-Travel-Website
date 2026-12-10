import Image from "next/image";
import Link from "next/link";
import { Landmark, Mountain, Waves } from "lucide-react";
import type { TravelStyle } from "@/types/travel";

const styleIcons = { mountain: Mountain, waves: Waves, landmark: Landmark };

export function StyleCard({
  style,
  index,
}: {
  style: TravelStyle;
  index: number;
}) {
  const Icon = styleIcons[style.icon];
  return (
    <Link href="/search" className={`style-card style-card-${index}`}>
      <div className="style-image">
        <Image
          src={style.image}
          alt={`${style.title} travel experience`}
          fill
          sizes="(max-width: 700px) 90vw, 33vw"
        />
        <span className="style-icon">
          <Icon size={20} />
        </span>
      </div>
      <div className="style-copy">
        <span className="eyebrow">01 / 0{index + 1} · travel your way</span>
        <h3>{style.title}</h3>
        <p>{style.description}</p>
      </div>
    </Link>
  );
}
