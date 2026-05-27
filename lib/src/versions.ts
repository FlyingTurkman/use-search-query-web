import { Version } from "@/types";








export const versions: Version[] = [
    {
        id: 0,
        name: '0.0.1',
        path: '0-0-1'
    },
    {
        id: 1,
        name: '1.0.0',
        path: '1-0-0'
    },
    {
        id: 2,
        name: '1.0.1',
        path: '1-0-1'
    },
    {
        id: 3,
        name: '1.1.0',
        path: '1-1-0'
    },
    {
        id: 4,
        name: '1.1.1',
        path: '1-1-1'
    },
    {
        id: 5,
        name: '1.1.2',
        path: '1-1-2'
    },
    {
        id: 6,
        name: '1.1.3',
        path: '1-1-3'
    },
    {
        id: 7,
        name: '1.1.4',
        path: '1-1-4'
    },
    {
        id: 8,
        name: '1.1.5',
        path: '1-1-5'
    },
]




export function getLatestVersion(): Version | undefined {

  const sortedVersions = versions.sort((a, b) => b.id - a.id)

  const latestVersion = sortedVersions[0]

  if (!latestVersion) {
    return undefined
  } 

  return latestVersion
}

export function isValidVersion(versionPath: string): boolean {

    const isExist = versions.find((v) => v.path == versionPath)

    if (isExist) {
        return true
    } else {
        return false
    }
}

export function getVersionByVersionPath(versionPath?: string): Version | null {

    if (!versionPath) return null
    
    const isExist = isValidVersion(versionPath)

    if (!isExist) return null

    const version = versions.find((v) => v.path == versionPath)

    if (!version) return null

    return version
}