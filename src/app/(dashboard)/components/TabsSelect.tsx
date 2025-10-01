
"use client"

import { useEffect, useState } from "react";

interface Props {
    name: string;
    items: {
        id: number;
        title: string;
    }[];
    onChange(id: number): void;
    defaultActiveId: number;
}

function TabsSelect({ items, onChange, defaultActiveId, name }: Props) {
    const [activeId, setActiveId] = useState<number>(defaultActiveId)
    const [activePos, setActivePos] = useState<{ x: number, y: number, w: number, h: number }>()

    useEffect(
        () => {
            const target = document.getElementById(`switch-tabs-${name}-${defaultActiveId}`)

            if (!target) return

            const boundries = target.getBoundingClientRect()
            setActivePos({ x: boundries.x, y: boundries.y, w: boundries.width, h: boundries.height })
        }, [defaultActiveId]
    )

    const handleTabClick = (id: number) => {
        setActiveId(id)
        onChange?.(id)
    }

    return (
        <div className="bg-gray-100 rounded-lg py-1 px-1.5 flex items-center gap-x-2 relative z-10">
            {
                items?.map(item => (
                    <button
                        key={item.id}
                        id={`switch-tabs-${name}-${item.id}`}
                        className={"py-0.5 px-6 cursor-pointer transition-colors duration-150 rounded-lg text-center"}
                        onClick={(e) => {
                            handleTabClick(item.id)
                            const target: HTMLButtonElement = e.target as HTMLButtonElement
                            const boundries = target.getBoundingClientRect()
                            setActivePos({ x: boundries.x, y: boundries.y, w: boundries.width, h: boundries.height })
                        }}
                    >
                        <span className="text-sm text-[#1e7dec] pointer-events-none">
                            {item.title}
                        </span>
                    </button>
                ))
            }

            {
                activePos
                    ?
                    <div
                        className="w-1 h-1 bg-white transition-all duration-200 fixed -z-10 rounded-lg"
                        style={{
                            top: activePos.y,
                            left: activePos.x,
                            width: activePos.w,
                            height: activePos.h
                        }}
                    ></div>
                    :
                    null
            }
        </div>
    )
}

export default TabsSelect