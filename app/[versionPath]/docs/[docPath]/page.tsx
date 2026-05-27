import { getDocPage } from "@/lib/src/docs"
import { getVersionByVersionPath } from "@/lib/src/versions"
import { notFound } from "next/navigation"















export default async function Page({
    params
}: {
    params: Promise<{
        versionPath: string,
        docPath: string
    }>
}) {

    const { versionPath, docPath } = await params

    const version = getVersionByVersionPath(versionPath)

    if (!version) {
        notFound()
    }

    const docPage = getDocPage(version.id, docPath)

    if (!docPage) {
        notFound()
    }

    return (
        <div>
            <docPage.component/>
        </div>
    )
}