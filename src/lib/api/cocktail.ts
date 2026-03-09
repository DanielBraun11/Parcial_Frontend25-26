import api from '@/lib/api/axios'

// Inicio
export const getAllCocktails = () => {
    return api.get('search.php?s=margarita').then((response) => {
        return response.data.drinks
    })
}

// Buscar
export const getCocktailBySearch = (name: string) => {
    return api.get(`search.php?s=${name}`).then((response) => {
        return response.data.drinks
    })
}

// Datos del cocktail
export const getCocktailById = (id: string) => {
    return api.get(`lookup.php?i=${id}`).then((response) => {
        return response.data.drinks[0]
    })
}

// Cocktail random
export const getRandomCocktail = () => {
    return api.get('random.php').then((response) => {
        return response.data.drinks[0]
    })
}