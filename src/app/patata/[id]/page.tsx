'use client'

import Link from 'next/link'
import { getCocktailById, getRandomCocktail } from '@/lib/api/cocktail'
import { Cocktail } from '@/types'
import { AxiosError } from 'axios'
import { useEffect, useState } from 'react'

interface Props {
    params: Promise<{
        id: string
    }>
}

const DetailPage = ({ params }: Props) => {
    const [cocktail, setCocktail] = useState<Cocktail | null>(null)
    const [id, setId] = useState<string | null>(null)

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        params.then((p) => {
            setId(p.id)
        })
    }, [params])

    useEffect(() => {
        if (!id) return

        setLoading(true)
        setError(null)

        const peticion =
            id === 'random' ? getRandomCocktail() : getCocktailById(id)

        peticion
            .then((c) => {
                setCocktail(c)
            })
            .catch((e: AxiosError) => {
                setError(e.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [id])

    const ingredientes: string[] = []

    if (cocktail) {
        for (let i = 1; i <= 15; i++) {
            const ingrediente = cocktail[`strIngredient${i}`]
            if (ingrediente && ingrediente.trim() !== '') {
                ingredientes.push(ingrediente)
            }
        }
    }

    return (
        <div>
        <Link href="/">Volver</Link>

        {loading && <h1>Loading...</h1>}
        {error && <h1>Error: {error}</h1>}

        {!loading && !error && cocktail && (
          <div>
              <h1>{cocktail.strDrink}</h1>

              <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink} width="300" />

              <p>Categoria: {cocktail.strCategory}</p>
              <p>Alcoholico: {cocktail.strAlcoholic}</p>
              <p>Vaso: {cocktail.strGlass}</p>
              <p>Instrucciones: {cocktail.strInstructions}</p>

              <h2>Ingredientes</h2>

              <ul>
                  {ingredientes.map((i) => (
                      <li key={i}>{i}</li>
                  ))}
              </ul>
          </div>
            )}
        </div>
    )
}

export default DetailPage