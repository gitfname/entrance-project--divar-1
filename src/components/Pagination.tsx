
"use client"

import ChevronRightIconOutline from "@/icons/ChevronRightIconOutline";
import { convertNumbersToArabicIndic } from "@/utils/english-digits-to-arabic";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

interface Props {
    value: number;
    total: number;
}

function Pagination({ total, value }: Props) {
    const [activeIndex, setActiveIndex] = useState(value ?? 0)

    return (
        <div className="flex items-center gap-0.5 select-none">
            <ChevronRightIconOutline
                onClick={() => activeIndex > 0 && setActiveIndex(index => index - 1)}
                className={twMerge(
                    "w-4 h-4 rotate-180 stroke-zinc-700 mr-2 cursor-pointer",
                    activeIndex === 0 && "stroke-zinc-400 cursor-default"
                )}
            />

            {
                Array.from({ length: total })?.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={twMerge(
                            `size-6 rounded-md bg-transparent text-zinc-800 cursor-pointer
                            hover:bg-[#006cea] hover:text-white transition-colors duration-150`,
                            activeIndex === index && "bg-[#006cea] text-white"
                        )}>
                        <span className="text-sm">{convertNumbersToArabicIndic((index + 1) + "")}</span>
                    </button>
                ))
            }

            <ChevronRightIconOutline
                onClick={() => (activeIndex + 1) < total && setActiveIndex(index => index + 1)}
                className={twMerge(
                    "w-4 h-4 stroke-zinc-700 ml-2 cursor-pointer",
                    activeIndex + 1 === total && "stroke-zinc-400 cursor-default"
                )}
            />
        </div>
    )
}

export default Pagination