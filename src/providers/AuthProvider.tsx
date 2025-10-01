
"use client"

import { ILoginApiResponseData, loginApi } from "@/services/api/auth.api";
import { userProfileStore } from "@/stores/user-profile.store";
import { ReactNode, useEffect, useState } from "react"


interface Props {
    children: ReactNode;
}

function AuthProvider({ children }: Props) {
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(
        () => {
            async function main() {
                const token = localStorage.getItem("token")

                if (token) {
                    setIsAuthenticated(true)
                    setIsLoading(false)
                }
                else {
                    const data = (await loginApi()).data
                    localStorage.setItem("token", data.data.token)
                    localStorage.setItem("refresh-token", data.data.refresh_token)

                    userProfileStore.setValue({
                        ...data.data.user
                    })

                    userProfileStore.setToken(data.data.token)

                    setIsAuthenticated(true)
                    setIsLoading(false)
                }
            }

            main()
        }, []
    )

    return (
        <>
            {
                isLoading
                    ?
                    <div className="fixed w-full h-full z-50 bg-gray-100 grid place-items-center">
                        <p className="text-lg font-iran-sans-medium text-zinc-800">درحال آماده سازی برنامه ...</p>
                    </div>
                    :
                    isAuthenticated
                        ?
                        children
                        :
                        <div className="fixed w-full h-full z-50 bg-gray-100 grid place-items-center">
                            <p className="text-lg font-iran-sans-medium text-zinc-800">لطفا وارد حساب کاربری شوید</p>
                        </div>
            }
        </>
    )
}

export default AuthProvider