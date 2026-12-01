import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  catalogQueryFromParams,
  paramsFromCatalogQuery,
  type CatalogQuery,
} from '../domain/catalog.ts'

export function useCatalogQuery() {
  const [params, setParams] = useSearchParams()
  const query = catalogQueryFromParams(params)

  const update = useCallback(
    (partial: Partial<CatalogQuery>) => {
      setParams(
        (current) => paramsFromCatalogQuery({ ...catalogQueryFromParams(current), ...partial }),
        { replace: true },
      )
    },
    [setParams],
  )

  const replace = useCallback(
    (next: CatalogQuery) => {
      setParams(paramsFromCatalogQuery(next), { replace: true })
    },
    [setParams],
  )

  const reset = useCallback(() => {
    setParams(new URLSearchParams(), { replace: true })
  }, [setParams])

  return { query, update, replace, reset }
}
