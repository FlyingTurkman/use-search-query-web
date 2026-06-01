'use client'

import { useForm } from 'react-hook-form'
import { usePathname, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useSearchQuery } from 'use-search-query'

interface FormInputs {
  firstName: string
  lastName: string
  email: string
}

export default function WithFormExample() {
  const { routeToSearchParams } = useSearchQuery()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const { register, handleSubmit, reset } = useForm<FormInputs>({
    defaultValues: {
      firstName: searchParams.get('firstName') || '',
      lastName: searchParams.get('lastName') || '',
      email: searchParams.get('email') || ''
    }
  })

  function onSubmit(data: FormInputs) {
    routeToSearchParams(pathname, {
      firstName: data.firstName || undefined,
      lastName: data.lastName || undefined,
      email: data.email || undefined
    })
  }

  function resetForm() {
    reset({ firstName: '', lastName: '', email: '' })
    routeToSearchParams(pathname, {}, { reset: true })
  }

  const appliedFirstName = searchParams.get('firstName')
  const appliedLastName = searchParams.get('lastName')
  const appliedEmail = searchParams.get('email')
  const hasFilters = appliedFirstName || appliedLastName || appliedEmail

  return (
    <div className="p-6 bg-muted rounded-lg border border-border">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            placeholder="Enter first name..."
            {...register('firstName')}
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            placeholder="Enter last name..."
            {...register('lastName')}
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter email..."
            {...register('email')}
            className="mt-2"
          />
        </div>

        <div className="flex gap-2">
          <Button type="submit" variant="default">
            Apply Filters
          </Button>
          <Button type="button" onClick={resetForm} variant="outline">
            Reset
          </Button>
        </div>

        {hasFilters && (
          <div className="p-3 bg-primary text-primary-foreground rounded">
            <p className="text-sm font-medium">Applied Filters:</p>
            <div className="text-sm font-mono mt-2 space-y-1">
              {appliedFirstName && <p>firstName: {appliedFirstName}</p>}
              {appliedLastName && <p>lastName: {appliedLastName}</p>}
              {appliedEmail && <p>email: {appliedEmail}</p>}
            </div>
          </div>
        )}
      </form>
    </div>
  )
}
