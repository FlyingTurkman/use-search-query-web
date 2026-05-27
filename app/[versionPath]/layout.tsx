import { getLatestVersion, isValidVersion } from "@/lib/src/versions"
import { redirect } from "next/navigation"
import { ReactNode } from "react"










export default async function RootLayout({
    children,
    params
}: {
    children: ReactNode,
    params: Promise<{
        versionPath: string
    }>
}) {


    const { versionPath } = await params

    if (!versionPath) {
        const latestVersion = getLatestVersion()
  
        if (latestVersion) {
            redirect(`/${latestVersion.path}`)
        }
    } else {
        const isValid = isValidVersion(versionPath)

        if (!isValid) {
            const latestVersion = getLatestVersion()

            if (latestVersion) {
                redirect(`/${latestVersion.path}`)
            }
        }
    }
    return (
        <div
        className="p-4 container"
        >
            {children}
        </div>
    )
}