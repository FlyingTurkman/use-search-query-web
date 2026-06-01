import { getGuidePage } from "@/lib/src/guidesDocs"
import { getVersionByVersionPath } from "@/lib/src/versions"
import { notFound } from "next/navigation"

export default async function Page({
    params
}: {
    params: Promise<{
        versionPath: string,
        guidePath: string
    }>
}) {

    const { versionPath, guidePath } = await params

    const version = getVersionByVersionPath(versionPath)

    if (!version) {
        notFound()
    }

    const guidePage = getGuidePage(version.id, guidePath)

    if (!guidePage) {
        notFound()
    }

    return (
        <div>
            <guidePage.component/>
        </div>
    )
}
