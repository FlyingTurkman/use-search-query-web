'use client'

import { IoChevronDown } from "react-icons/io5"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar"
import { useParams, usePathname, useRouter } from "next/navigation"
import { getVersionByVersionPath, versions } from "@/lib/src/versions"
import Link from "next/link"
import { Separator } from "../ui/separator"












export default function LayoutSidebar() {

    const pathname = usePathname()
    const router = useRouter()

    const params = useParams()

    const versionPath = params?.versionPath

    const version = getVersionByVersionPath(versionPath?.toString())

    return (
        <Sidebar>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger
                            asChild
                            >
                                <SidebarMenuButton>
                                    Version: {version?.name} <IoChevronDown/>
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                            className="w-[--radix-popper-anchor-width]"
                            >
                                {versions.sort((a, b) => b.id - a.id).map((v) => {

                                    return (
                                        <DropdownMenuItem
                                        key={v.id}
                                        defaultChecked={versionPath == v.path}
                                        onSelect={() => {

                                            if (version) {
                                                router.push(pathname.replace(version.path, v.path))
                                            }
                                        }}
                                        >
                                            {v.name}
                                        </DropdownMenuItem>
                                    )
                                })}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <Separator/>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>
                        Hot to install?
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                asChild
                                >
                                    <Link
                                    href={`/${version?.path}/how-to-install`}
                                    >
                                        How to install?
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupLabel>
                        Docs
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                asChild
                                >
                                    <Link
                                    href={`/${version?.path}/docs/use-search-query`}
                                    >
                                        useSearchQuery
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                asChild
                                >
                                    <Link
                                    href={`/${version?.path}/docs/route-to-search-params`}
                                    >
                                        routeToSearchParams
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                asChild
                                >
                                    <Link
                                    href={`/${version?.path}/docs/set-search-params`}
                                    >
                                        setSearchParams
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupLabel>
                        Guides
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                asChild
                                >
                                    <Link
                                    href={`/${version?.path}/guides/basic-usage`}
                                    >
                                        Basic usage
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                asChild
                                >
                                    <Link
                                    href={`/${version?.path}/guides/with-form`}
                                    >
                                        With form
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                asChild
                                >
                                    <Link
                                    href={`/${version?.path}/guides/use-as-filter`}
                                    >
                                        Use as filter
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}