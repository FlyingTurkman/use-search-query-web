import { routeToSearchParamsDocs } from "./routeToSearchParamsDocs";
import { setSearchParamsDocs } from "./setSearchParamsDocs";
import { useSearchQueryDocs } from "./useSearchQueryDocs";











export const docs = [
    {
        docPath: 'use-search-query',
        docPages: useSearchQueryDocs
    },
    {
        docPath: 'route-to-search-params',
        docPages: routeToSearchParamsDocs
    },
    {
        docPath: 'set-search-params',
        docPages: setSearchParamsDocs
    },
]


export function getDocPage(versionId: number, docPath: string) {

    const doc = docs.find((d) => d.docPath == docPath) 

    if (!doc) return null

    const docPage = doc.docPages.find((docPage) => docPage.versionId.includes(versionId))

    if (!docPage) return null

    return docPage
}