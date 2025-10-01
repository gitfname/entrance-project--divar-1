"use client"

import { ActionIcon, Table, TextInput } from "@mantine/core"
import TabsSelect from "../../components/TabsSelect"
import { useQuery } from "@tanstack/react-query"
import SearchIconOutline from "@/icons/SearchIconOutline"
import ArrowLeftIconOutline from "@/icons/ArrowLeftIconOutline"
import { convertNumbersToArabicIndic } from "@/utils/english-digits-to-arabic"
import RectangleIconOutline from "@/icons/RectangleIconOutline"
import Pagination from "@/components/Pagination"

function page() {
    // const { data: currencyPrices, isLoading, isError } = useQuery({
    //     queryKey: ["currency-prices"],
    //     queryFn: getCurrencyPricesApi,
    //     retry: false,
    //     refetchOnWindowFocus: false
    // })

    return (
        <div className="px-7">
            <h2 className="text-base text-zinc-900 font-iran-sans-medium">نرخ ارز</h2>

            <div
                className="bg-white rounded-xl border border-gray-200 mt-4 py-4 px-6"
            >
                <div className="flex items-center justify-between mb-10">
                    <TabsSelect
                        name="currency-tabs"
                        items={[
                            { id: 1, title: "ارز" },
                            { id: 2, title: "رمز ارز" }
                        ]}
                        defaultActiveId={1}
                        onChange={() => { }}
                    />

                    <div className="w-full max-w-xs">
                        <TextInput
                            w="100%"
                            radius="md"
                            leftSection={<SearchIconOutline className="w-5 h-5" />}
                            placeholder="جست و جو"
                            classNames={{
                                input: "!bg-gray-50 !border-gray-50 focus:!border-gray-200 !py-5"
                            }}
                        />
                    </div>
                </div>

                <Table highlightOnHover highlightOnHoverColor="#f1faff">
                    <Table.Thead>
                        <Table.Tr>
                            <Table.Th><span className="!text-sm font-normal text-zinc-800">نوع</span></Table.Th>
                            <Table.Th><span className="!text-sm font-normal text-zinc-800">خرید شما (ریال)</span></Table.Th>
                            <Table.Th><span className="!text-sm font-normal text-zinc-800">فروش شما (ریال)</span></Table.Th>
                            <Table.Th><span className="!text-sm font-normal text-zinc-800">تغییرات (24 ساعت)</span></Table.Th>
                            <Table.Th><span className="!text-sm font-normal text-zinc-800">آخرین به روزرسانی</span></Table.Th>
                            <Table.Th></Table.Th>
                        </Table.Tr>
                    </Table.Thead>

                    <Table.Tbody>
                        <Table.Tr>
                            <Table.Td>
                                <span className="text-sm text-zinc-800">دلار آمریکا</span>
                            </Table.Td>

                            <Table.Td>
                                <span className="text-sm text-zinc-800">{(517000).toLocaleString("fa-IR")}</span>
                            </Table.Td>

                            <Table.Td>
                                <span className="text-sm text-zinc-800">{(507000).toLocaleString("fa-IR")}</span>
                            </Table.Td>

                            <Table.Td>
                                <span className="text-sm text-zinc-800">-</span>
                            </Table.Td>

                            <Table.Td>
                                <span className="text-sm text-zinc-800">{convertNumbersToArabicIndic("01:19 | 1402/02/19")}</span>
                            </Table.Td>

                            <Table.Td>
                                <ActionIcon color="gray" variant="subtle">
                                    <ArrowLeftIconOutline className="w-4" />
                                </ActionIcon>
                            </Table.Td>
                        </Table.Tr>

                        <Table.Tr>
                            <Table.Td>
                                <span className="text-sm text-zinc-800">یورو</span>
                            </Table.Td>

                            <Table.Td>
                                <span className="text-sm text-zinc-800">{(517000).toLocaleString("fa-IR")}</span>
                            </Table.Td>

                            <Table.Td>
                                <span className="text-sm text-zinc-800">{(507000).toLocaleString("fa-IR")}</span>
                            </Table.Td>

                            <Table.Td>
                                <span className="text-sm text-red-500">
                                    %{convertNumbersToArabicIndic("4")}
                                    <RectangleIconOutline className="w-2.5 inline-block fill-red-500 mr-1" />
                                </span>
                            </Table.Td>

                            <Table.Td>
                                <span className="text-sm text-zinc-800">{convertNumbersToArabicIndic("01:19 | 1402/02/19")}</span>
                            </Table.Td>

                            <Table.Td>
                                <ActionIcon color="gray" variant="subtle">
                                    <ArrowLeftIconOutline className="w-4" />
                                </ActionIcon>
                            </Table.Td>
                        </Table.Tr>

                        <Table.Tr>
                            <Table.Td>
                                <span className="text-sm text-zinc-800">لیر ترکیه</span>
                            </Table.Td>

                            <Table.Td>
                                <span className="text-sm text-zinc-800">{(517000).toLocaleString("fa-IR")}</span>
                            </Table.Td>

                            <Table.Td>
                                <span className="text-sm text-zinc-800">{(507000).toLocaleString("fa-IR")}</span>
                            </Table.Td>

                            <Table.Td>
                                <span className="text-sm text-green-500">
                                    %{convertNumbersToArabicIndic("28")}
                                    <RectangleIconOutline className="w-2.5 inline-block fill-green-500 mr-1 rotate-180" />
                                </span>
                            </Table.Td>

                            <Table.Td>
                                <span className="text-sm text-zinc-800">{convertNumbersToArabicIndic("01:19 | 1402/02/19")}</span>
                            </Table.Td>

                            <Table.Td>
                                <ActionIcon color="gray" variant="subtle">
                                    <ArrowLeftIconOutline className="w-4" />
                                </ActionIcon>
                            </Table.Td>
                        </Table.Tr>
                    </Table.Tbody>
                </Table>

                <div className="mt-8 w-max mr-auto" dir="ltr">
                    <Pagination value={0} total={4} />
                </div>
            </div>
        </div>
    )
}

export default page