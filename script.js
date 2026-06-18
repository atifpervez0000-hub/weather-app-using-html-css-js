const apiKey = "5761d6877cc9e07a3e90a4c631d1dc8d";

const apiUrl =
"https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");

const searchBtn = document.querySelector(".search button");

function checkWeather(city){

    fetch(`${apiUrl}${city}&appid=${apiKey}`)

    .then((response)=>{

        if(!response.ok){

            throw new Error("City not found");

        }

        return response.json();

    })

    .then((data)=>{

        console.log(data);

        document.querySelector(".city").innerHTML =
        data.name;

        document.querySelector(".temp").innerHTML =
        Math.round(data.main.temp) + "°C";

        document.querySelector(".humidity").innerHTML =
        data.main.humidity + "%";

        document.querySelector(".wind").innerHTML =
        data.wind.speed + " km/h";

    })

    .catch((error)=>{

        alert(error.message);

    });

}

searchBtn.addEventListener("click", ()=>{

    checkWeather(searchBox.value);

});

checkWeather("Karachi");