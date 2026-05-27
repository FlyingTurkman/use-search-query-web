import type { MDXComponents } from 'mdx/types'
import Code from './components/ui/code'
import H1 from './components/ui/h1'
import Link from 'next/link'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    code: Code,
    h1: H1,
    a: Link,
    ...components,
  }
}