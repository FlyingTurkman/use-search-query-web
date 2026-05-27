import { howToInstallPagesByVersion } from "@/lib/src/how-to-install"
import { getVersionByVersionPath } from "@/lib/src/versions"
import { notFound } from "next/navigation"

















export default async function Page({
    params
}: {
    params: Promise<{
        versionPath: string
    }>
}) {

    const { versionPath } = await params

    const version = getVersionByVersionPath(versionPath)

    if (!version) {
        notFound()
    }

    const doc = howToInstallPagesByVersion.find((h) => h.versionId.includes(version.id))

    if (!doc) {
        return notFound()
    }

    return (
        <div>
            <doc.component/>
        </div>
    )
}