"use client";

import Image from "next/image";
import Link from "next/link";
import { Card } from "@heroui/react";
import { getEditionHref, type Edition } from "@/content/editions";

export function EditionCard({ edition, latest }: { edition: Edition; latest: boolean }) {
  return (
    <Link
      href={getEditionHref(edition)}
      aria-label={`Leer boletín de ${edition.monthName.toLowerCase()} de ${edition.year}`}
      className="group block rounded-2xl text-inherit no-underline"
    >
      <Card className="gap-0 overflow-hidden rounded-2xl border border-[#e5e6e8] bg-white/90 p-0 shadow-[0_4px_24px_-16px_#20212420] transition-[box-shadow,transform,border-color] duration-300 group-hover:-translate-y-1 group-hover:border-[#caced3] group-hover:shadow-[0_12px_36px_-20px_#20212440]">
        <div className="relative aspect-[3/2] overflow-hidden bg-[#21172f]">
          <Image
            src={edition.cover}
            alt={edition.coverAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 520px"
            preload={latest}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none"
          />
        </div>
        <Card.Content className="flex flex-row items-center justify-between gap-4 px-5 py-5 sm:px-6">
          <Card.Title className="text-xl font-medium tracking-[-0.035em] text-[#202124]">
            {edition.monthName}
          </Card.Title>
          <div className="flex items-center gap-2.5 text-[#62656b]">
            <span className="text-sm">Leer</span>
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#777c84]">
              <path d="M12 5.5C8 3 4 4 3 4.5v15c1-.5 5-1.5 9 1 4-2.5 8-1.5 9-1v-15C20 4 16 3 12 5.5Z" strokeLinejoin="round" />
              <path d="M12 5.5v15" />
            </svg>
          </div>
        </Card.Content>
      </Card>
    </Link>
  );
}
