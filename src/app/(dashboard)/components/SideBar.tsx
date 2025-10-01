
"use client"

import ChevronRightIconOutline from "@/icons/ChevronRightIconOutline"
import { dashboardAtom } from "@/stores/atoms/global-atoms"
import { useAtom } from "jotai"
import HomeIconOutline from "@/icons/HomeIconOutline";
import WalletIconOutline from "@/icons/WalletIconOutline";
import FourSquaresIconOutline from "@/icons/FourSquaresIconOutline";
import BagIconOutline from "@/icons/BagIconOutline";
import MessageIconOutline from "@/icons/MessageIconOutline";
import UserIconOutline from "@/icons/UserIconOutline";
import SideBarLink from "./SideBarLink";
import Logo from "./Logo";
import { twMerge } from "tailwind-merge";
import LazyRender from "@/components/LazyRender";

function SideBar() {
    const [isOpen, setIsOpen] = useAtom(dashboardAtom.sidebar.isOpen)

    return (
        <aside className="bg-white relative">
            <button
                className="absolute top-14 left-0 -translate-x-1/2 w-[1.35rem] h-[1.35rem]
                rounded-full bg-[#1e7dec] grid place-items-center cursor-pointer z-20"
                onClick={() => setIsOpen(!isOpen)}
            >
                <ChevronRightIconOutline className={twMerge("h-3 stroke-white pl-0.5", !isOpen && "rotate-180")} />
            </button>

            <div className="w-max mx-auto py-8">
                {
                    isOpen
                        ?
                        <LazyRender wait={100}>
                            <Logo width={135} />
                        </LazyRender>
                        :
                        null
                }
            </div>

            <div className="space-y-2.5 min-w-max">
                <SideBarLink showTitle={isOpen} text="داشبورد" link="/dashboard" icon={<HomeIconOutline width={20} height={20} />} />
                <SideBarLink showTitle={isOpen} text="کیف پول" link="/dashboard/wallet" icon={<WalletIconOutline width={20} height={20} />} />
                <SideBarLink showTitle={isOpen} text="سرویس ها" link="/dashboard/services" icon={<FourSquaresIconOutline width={20} height={20} />} />
                <SideBarLink showTitle={isOpen} text="پیگیری سفارش ها" link="/dashboard/orders" icon={<BagIconOutline width={20} height={20} />} />
                <SideBarLink showTitle={isOpen} text="تیکت" link="/dashboard/tickets" icon={<MessageIconOutline width={20} height={20} />} />
                <SideBarLink showTitle={isOpen} text="نرخ ارز" link="/dashboard/currency" icon={<HomeIconOutline width={20} height={20} />} />
                <SideBarLink showTitle={isOpen} text="حساب کاربری" link="/dashboard/profile" icon={<UserIconOutline width={20} height={20} />} />
            </div>
        </aside>
    )
}

export default SideBar