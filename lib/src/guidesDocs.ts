import BasicUsage from '@/components/guides/basic-usage/BasicUsage.mdx'
import WithForm from '@/components/guides/with-form/WithForm.mdx'
import UseAsFilter from '@/components/guides/use-as-filter/UseAsFilter.mdx'

export const guidesDocs = [
    {
        guidePath: 'basic-usage',
        guidePages: [
            {
                versionId: [0, 1, 2, 3, 4, 5, 6, 7, 8],
                component: BasicUsage
            }
        ]
    },
    {
        guidePath: 'with-form',
        guidePages: [
            {
                versionId: [0, 1, 2, 3, 4, 5, 6, 7, 8],
                component: WithForm
            }
        ]
    },
    {
        guidePath: 'use-as-filter',
        guidePages: [
            {
                versionId: [0, 1, 2, 3, 4, 5, 6, 7, 8],
                component: UseAsFilter
            }
        ]
    }
]

export function getGuidePage(versionId: number, guidePath: string) {
    const guide = guidesDocs.find((g) => g.guidePath == guidePath)

    if (!guide) return null

    const guidePage = guide.guidePages.find((gPage) => gPage.versionId.includes(versionId))

    if (!guidePage) return null

    return guidePage
}
