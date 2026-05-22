let searchInp = document.getElementById("search")
let searchBtn = document.getElementById("search-btn")
let cityName = document.getElementById("city-name")
let temp = document.getElementById("temp")
let desc = document.getElementById("desc")
let wind = document.getElementById("wind")
let result = document.querySelector(".result")
let loader = document.querySelector(".loader")

let data = []
let API_KEY = "ee4e5de2f3afb22a6e050b2784e78b83"

async function getWeather(city) {
    try{
        
        result.classList.remove("hidden")
        loader.classList.remove("hidden")

        let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        
        let response = await fetch(url)
        data = await response.json()
        
        cityName.innerHTML = `${data.name}`
        temp.innerHTML = `${Math.round(data.main.temp)} °C`;
        desc.innerHTML = `${data.weather[0].description}`
        wind.innerHTML = `Shamol tezligi ${data.wind.speed} m/s`
        loader.classList.add("hidden")
    }
    catch(err){
        console.error('Xatolik',err);
    }
} 
searchBtn.addEventListener('click',()=>{
    let value = searchInp.value.trim()
    if(value !== ""){
        getWeather(value)
    }
    else{
        alert("Shahar nomini kiriting")
    }
})