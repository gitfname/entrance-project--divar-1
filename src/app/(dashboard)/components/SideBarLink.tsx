"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useMemo } from "react";
import { twMerge } from "tailwind-merge";

interface Props {
    link?: string;
    text: string;
    icon?: ReactNode;
    showTitle?: boolean;
}

function SideBarLink({ text, icon, link, showTitle }: Props) {
    const pathname = usePathname()

    const content = useMemo(
        () => {
            return (
                <div
                    className={twMerge(`flex items-center gap-1.5 group-hover:bg-[#f2f8fe]
                    transition-colors duration-200 py-2.5 px-3.5 stroke-zinc-800 text-zinc-800 relative
                    group-hover:text-[#1e7dec] group-hover:stroke-[#1e7dec]`,
                        pathname === link && "text-[#1e7dec] stroke-[#1e7dec] bg-[#f2f8fe]"
                    )}
                >
                    {
                        icon
                            ?
                            icon
                            :
                            null
                    }

                    {
                        showTitle
                            ?
                            <p className="text-sm font-iran-sans-medium">{text}</p>
                            :
                            null
                    }

                    {
                        pathname === link
                            ?
                            <div className="absolute top-1/2 -translate-y-1/2 h-7 right-0 w-1 rounded-tl-md rounded-bl-md bg-[#1e7dec]"></div>
                            :
                            null
                    }
                </div>
            )
        }, [text, icon, link, pathname]
    )

    return (
        link
            ?
            <Link
                href={link}
                className="relative group block"
            >
                {content}
            </Link>
            :
            <div>
                {content}
            </div>
    )
}

export default SideBarLink