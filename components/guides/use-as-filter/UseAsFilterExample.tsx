'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { usePathname, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { useSearchQuery } from 'use-search-query'

interface Character {
  id: number
  name: string
  status: string
  species: string
  image: string
}

interface FormInputs {
  name: string
  status: string
}

interface ApiResponse {
  info: {
    count: number
    pages: number
    next: string | null
    prev: string | null
  }
  results: Character[]
}

export default function UseAsFilterExample() {
  const { routeToSearchParams } = useSearchQuery()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const { register, handleSubmit, reset } = useForm<FormInputs>({
    defaultValues: {
      name: searchParams.get('name') || '',
      status: searchParams.get('status') || ''
    }
  })

  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || '')

  const [characters, setCharacters] = useState<Character[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalPages, setTotalPages] = useState(0)

  const currentName = searchParams.get('name') || ''
  const currentStatus = searchParams.get('status') || ''
  const currentPage = parseInt(searchParams.get('page') || '1')

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true)
      setError(null)

      try {
        let url = 'https://rickandmortyapi.com/api/character?'
        const params = new URLSearchParams()

        if (currentName) params.append('name', currentName)
        if (currentStatus) params.append('status', currentStatus)
        params.append('page', currentPage.toString())

        const response = await fetch(url + params.toString())

        if (!response.ok) {
          if (response.status === 404) {
            setCharacters([])
            setTotalPages(0)
          } else {
            throw new Error('Failed to fetch characters')
          }
        } else {
          const data: ApiResponse = await response.json()
          setCharacters(data.results)
          setTotalPages(data.info.pages)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
        setCharacters([])
      } finally {
        setLoading(false)
      }
    }

    fetchCharacters()
  }, [currentName, currentStatus, currentPage])

  function onSubmit(data: FormInputs) {
    routeToSearchParams(pathname, {
      name: data.name || undefined,
      status: selectedStatus || undefined,
      page: undefined
    })
  }

  function resetFilters() {
    reset({ name: '', status: '' })
    routeToSearchParams(pathname, {}, { reset: true })
  }

  function goToPage(page: number) {
    const params = new URLSearchParams(window.location.search)
    params.set('page', page.toString())
    window.history.replaceState({}, '', `${pathname}?${params.toString()}`)
  }

  return (
    <div className="space-y-6">
      {/* Filter Form */}
      <div className="p-6 bg-muted rounded-lg border border-border">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Character Name</Label>
            <Input
              id="name"
              placeholder="Search by name..."
              {...register('name')}
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="status">Status</Label>
            <Select value={selectedStatus ?? 'all'} onValueChange={setSelectedStatus}>
              <SelectTrigger id="status" className="mt-2">
                <SelectValue placeholder="Select status..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="alive">Alive</SelectItem>
                <SelectItem value="dead">Dead</SelectItem>
                <SelectItem value="unknown">Unknown</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2">
            <Button type="submit" variant="default">
              Search
            </Button>
            <Button type="button" onClick={resetFilters} variant="outline">
              Reset
            </Button>
          </div>
        </form>
      </div>

      {/* Results */}
      {loading && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">Loading characters...</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {!loading && characters.length === 0 && !error && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">
            {currentName || currentStatus ? 'No characters found' : 'Start searching for characters'}
          </p>
        </div>
      )}

      {characters.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {characters.map(character => (
              <div
                key={character.id}
                className="border border-border rounded-lg overflow-hidden bg-card hover:shadow-lg transition-shadow"
              >
                <img
                  src={character.image}
                  alt={character.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{character.name}</h3>
                  <p className="text-sm text-muted-foreground">{character.species}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        character.status === 'Alive'
                          ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200'
                          : character.status === 'Dead'
                          ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                      }`}
                    >
                      {character.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center">
              <Pagination>
                <PaginationContent>
                  {currentPage > 1 && (
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() => goToPage(currentPage - 1)}
                        href="#"
                      />
                    </PaginationItem>
                  )}

                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    const pageNum = currentPage <= 3 ? i + 1 : currentPage - 2 + i
                    if (pageNum > totalPages) return null
                    return (
                      <PaginationItem key={pageNum}>
                        <PaginationLink
                          onClick={() => goToPage(pageNum)}
                          href="#"
                          isActive={pageNum === currentPage}
                        >
                          {pageNum}
                        </PaginationLink>
                      </PaginationItem>
                    )
                  })}

                  {currentPage < totalPages && (
                    <PaginationItem>
                      <PaginationNext
                        onClick={() => goToPage(currentPage + 1)}
                        href="#"
                      />
                    </PaginationItem>
                  )}
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </>
      )}
    </div>
  )
}
