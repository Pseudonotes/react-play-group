
const SearchBar = () => {
  return <>
    <section className="border-2 rounded-4xl px-3 grid grid-cols-2 grid-rows-1 gap-0 content-around">
        <img className="p-4 m-0" src="src/assets/search_24dp.svg" />
        <input type='text' className='m-2 text-2xl' placeholder='search'/>
    </section>
  </>
}

export default SearchBar
