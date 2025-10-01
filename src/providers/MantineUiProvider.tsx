
"use client"

import { ReactNode } from "react"
import { DirectionProvider, MantineProvider, TextInput } from "@mantine/core"

interface Props {
    children: ReactNode;
}

function MantineUiProvider({ children }: Props) {
    return (
        <DirectionProvider detectDirection={false} initialDirection="rtl">
            <MantineProvider
            theme={{
                fontFamily: "iran-sans"
            }}
            >
                {children}
            </MantineProvider>
        </DirectionProvider>
    )
}

export default MantineUiProvider