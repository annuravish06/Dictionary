import React from 'react'

const Search = () => {
    const [word, setWord] = React.useState()
    const [search, setSearch] = React.useState()

const myfuc =async () => {
const url= await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${search}`)
const data= await url.json()
console.log(data);
setWord(data[0])

}

const handle = (e) => {
    console.log(e.target.value);
    setSearch(e.target.value)
}



  return (
    <>
    <div className='app'>
    <h1>Dictionary</h1>
    <div className="search-container">
        <div className="searchBar">
            <input type="text" placeholder="Search for a word..." onChange={handle} />
            <button onClick={myfuc}>Search</button>
        </div>
    </div>
        <div className='datas'>
                 {
                    word ? 
                    <div className='datas'>
                     <h2>Word : {word.word}</h2>
                     <p>Part Of Speech : {word.meanings[0].partOfSpeech}</p>
                     <p>Definition : {word.meanings[0].definitions[0].definition }</p>
                     <p>Synoyms : {word.meanings[0].synonyms[0]                     }</p>
                     <p>Example : {word.meanings[0].definitions[0].example}</p>
                     <button onClick={()=>window.open(word.sourceUrls[0],"_blank")}>Read More</button>
                                                       
                    </div>
                    : ""
                 }
                </div>
    </div>
    </>
  )
}

export default Search