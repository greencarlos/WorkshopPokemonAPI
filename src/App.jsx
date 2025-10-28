import { useState, useEffect } from 'react'
import './App.css'
import PokemonList from './components/PokemonList'

function App() {
  const [list, setList] = useState([])

  useEffect(() => {
  fetch('https://pokeapi.co/api/v2/pokemon?limit=100')
  .then(res => res.json())
  .then(res => setList(res.results))
  .catch(err => console.error(err))
  }, [])
  
  return (
    <>
      <h1>Pokemon API</h1>
      <PokemonList list={list} />
    </>
  )
}

export default App
