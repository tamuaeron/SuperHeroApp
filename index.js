const SuperHeroImageDiv = document.getElementById("SuperHeroImage")
const HeroButton = document.getElementById("SuperButton")


const SUPERHERO_TOKEN = '9904aea54c4077388d28a24bb96daffe'
const BASE_URL = `https://superheroapi.com/api.php/${SUPERHERO_TOKEN}`
const searchButton = document.getElementById('searchButton')
const searchInput = document.getElementById("searchInput")


const getSuperHero = (id, name) => {
    fetch(`${BASE_URL}/${id}`)
    .then(response => response.json())
    .then(json =>{
       console.log(json.powerstats)
       const superHero = json
       getStatsHTML(superHero)
    const name = `<h2>${json.name}</h2>`
     const stats = getStatsHTML(json)
   
  
})
}

const statToEmoji = {
    intelligence:'🧠',
    strength:'💪',
    speed:'⚡️',
    durability:'🏋️‍♀️',
    power:'📊',
    combat:'⚔️',
}


const getStatsHTML = (character) => {
  const name = `<h2>${character.name}</h2>`
  const img = `<img src = "${character.image.url}" height="200" width="200"/>`
 const stats =  Object.keys(character.powerstats).map(stat => {
   return `<p>${statToEmoji[stat]}
   ${stat.toUpperCase()}:${character.powerstats[stat]} </p>
   `
  }).join('')
 
  SuperHeroImageDiv.innerHTML = ` ${name}${img} ${stats} `
 
}


const getSearchSuperHero = (name) => {
    fetch(`${BASE_URL}/search/${name}`)
    .then(response => response.json())
    .then(json => {
        const hero = json.results[0]
        getStatsHTML(hero)


    })
}

const randomHero  = () => {
    const randomId = Math.floor(Math.random() * 731) + 1
    getSuperHero(randomId)
}

HeroButton.onclick = () => randomHero()
searchButton.onclick = () => getSearchSuperHero(searchInput.value)



