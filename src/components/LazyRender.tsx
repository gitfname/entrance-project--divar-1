
"use client"

import { ReactNode, useEffect, useState } from "react"


interface Props {
    children: ReactNode;
    wait: number;
}

function LazyRender({ children, wait }: Props) {
    const [canRender, setCanRender] = useState(false)

    useEffect(
        () => {
            const timeOut = setTimeout(() => {
                setCanRender(true)
            }, wait);

            return () => {
                clearTimeout(timeOut)
            }
        }, []
    )

    return (
        canRender
            ?
            children
            :
            null
    )
}

export default LazyRender