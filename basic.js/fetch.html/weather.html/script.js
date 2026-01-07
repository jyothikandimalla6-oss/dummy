const fetchData = async(cityname)=>{
const APIkey = '37dbc2c548d1d482406675122ef526bd'
const error =document.getElementById("error");
const output = document.getElementById("output");
const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${APIkey}&units=metric`);
if(response.ok){
    error.textContent='failed to fetch'
    return
}
 const data = await response.json()
 console.log(data)
}
const callerFun = ()=>{
    const searchInput=document.getElementById("searchInput").Value.trim();
    const error=document.getElementById("error")
    error.style.color='red'
    if(!searchInput){
        error.textContent="enter city name"
        return
    }
    console.log(searchInput)
    fetchdata(searchInput)
}
