import {useState} from 'react'
import PokemonDetails from './PokemonDetails'

function PokemonList({list}) {
    const [seeList, setSeeList] = useState(true)

    const handleClick = () => {
        console.log('clicked button')
        setSeeList(false)
    }

    return (
        <ul>
    {seeList && list.map((pokemon, i) => {
        console.log(pokemon)
        return (
        <>
        <p key={i}> {pokemon.name}</p>
        <button key={pokemon.name} onClick={handleClick}>Learn more</button>
        </>
        )
        })}

        {!seeList && <PokemonDetails />}
    </ul>
    )
}

export default PokemonList