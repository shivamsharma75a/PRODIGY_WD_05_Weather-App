const apiKey = "03b039da5be354af0ca4e10a5ed61284";

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            alert("City not found!");
            return;
        }

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temperature").innerText =
            Math.round(data.main.temp) + "°C";
        document.getElementById("description").innerText =
            data.weather[0].description;
        document.getElementById("humidity").innerText =
            data.main.humidity;
        document.getElementById("wind").innerText =
            data.wind.speed;

        // Weather Icon
        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    } catch (error) {
        alert("Something went wrong!");
        console.log(error);
    }

}