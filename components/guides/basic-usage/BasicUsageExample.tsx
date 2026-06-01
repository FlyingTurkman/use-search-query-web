'use client'

import { useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useSearchQuery } from 'use-search-query'

export default function BasicUsageExample() {

  const { routeToSearchParams } = useSearchQuery()
  const pathname = usePathname()
  const [searchTerm, setSearchTerm] = useState<string>('')

  const searchParams = useSearchParams()

  const searchTermQuery = searchParams.get('searchTerm')


  function search() {
    routeToSearchParams(pathname, { searchTerm })
  }

  function resetFilters() {
    routeToSearchParams(pathname, { }, { reset: true })
  }

  return (
    <div className="p-6 bg-muted rounded-lg border border-border">
      <div className="space-y-4">
        <div>
          <Label htmlFor="search">Search Term</Label>
          <Input
            id="search"
            placeholder="Enter a search term..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && search()}
            className="mt-2"
          />
        </div>

        <div className="flex gap-2">
          <Button onClick={search} variant="default">
            Search
          </Button>
          <Button onClick={resetFilters} variant="outline">
            Reset
          </Button>
        </div>

        {searchTermQuery && (
          <div className="p-3 bg-primary text-primary-foreground rounded">
            <p className="text-sm font-medium">Current Search Query:</p>
            <p className="text-sm font-mono mt-1">{searchTermQuery}</p>
          </div>
        )}
      </div>
    </div>
  )
}
