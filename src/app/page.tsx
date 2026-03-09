'use client'

import { getAllCocktails, getCocktailBySearch } from '@/lib/api/cocktail'
import { Cocktail } from '@/types'
import { AxiosError } from 'axios'
import { useState, useEffect } from 'react'
import Link from 'next/link'

import CocktailCard from './components/CocktailCard'

const Home = () => {
    const [palabra, setPalabra] = useState<string | null>(null)
    const [palabraFinal, setPalabraFinal] = useState<string | null>('')

    const [cocktails, setCocktails] = useState<Cocktail[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        getAllCocktails()
            .then((c) => {
                setCocktails(c)
            })
            .catch((e: AxiosError) => {
                setError(e.message)
            })
    }, [])

    useEffect(() => {
        if (!palabraFinal) return

        setLoading(true)
        setError(null)

        getCocktailBySearch(palabraFinal)
            .then((c) => {
                setCocktails(c || [])
            })
            .catch((e: AxiosError) => {
                setError(e.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [palabraFinal])

    return (
        <div>
            <h1>BUSCA UN COCKTAIL:</h1>

            <br />

            <div>
                <input onChange={(c) => setPalabra(c.target.value)}></input>
                <button onClick={() => setPalabraFinal(palabra)}>Buscar</button>
            </div>

            <br />

            <Link href="/patata/random">Dime algo bonito</Link>

            <br />
            <br />

            {loading && <h1>Loading...</h1>}
            {error && <h1>Error: {error}</h1>}

            <div>
                {!loading &&
                    !error &&
                    cocktails.length > 0 &&
                    cocktails.map((c) => (
                        <CocktailCard key={c.idDrink} cocktail={c}></CocktailCard>
                    ))}
            </div>
        </div>
    )
}

export default Home