import { useState } from "react"

const SearchBar = ({ onSearch }) => {

  const [city, setCity] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!city) return

    onSearch(city)
    setCity("")
  }

  return (

    <form
      onSubmit={handleSubmit}
      className="flex gap-2 mb-6"
    >

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e)=>setCity(e.target.value)}
        className="border rounded p-2 text-black bg-white"
      />

      <button
        className="bg-blue-500 text-white px-4 rounded"
      >
        Search
      </button>

    </form>
  )
}

export default SearchBar