import Link from 'next/link'
import { Cocktail } from '@/types'

interface Props {
    cocktail: Cocktail
}

const CocktailCard = ({ cocktail }: Props) => {
    return (
        <div>
            <Link href={`/patata/${cocktail.idDrink}`}>
                <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink} width="200" />
                <p>{cocktail.strDrink}</p>
            </Link>
        </div>
    )
}

export default CocktailCard