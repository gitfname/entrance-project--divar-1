"use client"

import { ReactNode } from "react"

import SideBar from "./components/SideBar";
import { useAtomValue } from "jotai";
import { dashboardAtom } from "@/stores/atoms/global-atoms";
import { twMerge } from "tailwind-merge";
import SearchIconOutline from "@/icons/SearchIconOutline";
import QuestionSquareIconOutline from "@/icons/QuestionSquareIconOutline";
import BellIconOutline from "@/icons/BellIconOutline";
import Image from "next/image";

interface Props {
    children: ReactNode;
}

function layout({ children }: Props) {
    const isSidebardOpen = useAtomValue(dashboardAtom.sidebar.isOpen)

    return (
        <div
            className={twMerge(
                "w-full h-screen overflow-y-hidden grid grid-cols-[15rem_1fr] transition-all",
                !isSidebardOpen && "grid-cols-[4rem_1fr]"
            )}
        >
            <SideBar />

            <div className="bg-[#f6f7fa] overflow-y-auto">
                <nav className="py-8 mb-4 px-8 flex items-center justify-between">
                    <h2 className="text-base font-iran-sans-semi-bold text-zinc-900">مهرناز عادلخانی</h2>

                    <div className="flex items-center gap-2.5">
                        <SearchIconOutline className="w-6 stroke-zinc-800 cursor-pointer" />

                        <QuestionSquareIconOutline className="w-6 stroke-zinc-600 cursor-pointer" />

                        <BellIconOutline className="w-6 stroke-zinc-800 cursor-pointer" />

                        <Image
                            width={200}
                            height={200}
                            alt="profile pic"
                            src="/images/profile-pic.png"
                            className="size-8 rounded-full"
                        />
                    </div>
                </nav>

                <main>
                    {children}
                </main>
            </div>
        </div>
    )
}

export default layout