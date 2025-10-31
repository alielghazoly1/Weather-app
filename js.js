let apiKey = '38c8f743dc9dad3b44f625edcbe1f760';
let apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric';
let searchBox = document.querySelector('.search input');
let searchBtn = document.querySelector('.search button');
let weatherIcon = document.querySelector('.weather-icon');

async function checkWeather(city) {
  let response = await fetch(`${apiUrl}&q=${city}&appid=${apiKey}`);

  if (response.status == 404) {
    // في حالة المدينة غلط
    document.querySelector('.error').style.display = 'block';
    document.querySelector('.weather').style.display = 'none';
  } else {
    //  نجيب البيانات هنا
    let data = await response.json();
    console.log(data);

    // نعرض البيانات
    document.querySelector('.city').innerHTML = data.name;
    document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + '°C';
    document.querySelector('.humidity').innerHTML = data.main.humidity + '%';
    document.querySelector('.wind').innerHTML = data.wind.speed + ' km/h';

    // اختيار الصورة المناسبة للحالة الجوية
    if (data.weather[0].main === "Clouds") {
      weatherIcon.src = "photos/clouds.png";
    } else if (data.weather[0].main === "Clear") {
      weatherIcon.src = "photos/clear.png";
    } else if (data.weather[0].main === "Rain") {
      weatherIcon.src = "photos/rain.png";
    } else if (data.weather[0].main === "Drizzle") {
      weatherIcon.src = "photos/drizzle.png";
    } else if (data.weather[0].main === "Mist") {
      weatherIcon.src = "photos/mist.png";
    }

    // عرض الطقس وإخفاء الخطأ
    document.querySelector('.weather').style.display = 'block';
    document.querySelector('.error').style.display = 'none';
  }
}

// عند الضغط على الزر
searchBtn.addEventListener('click', () => {
  checkWeather(searchBox.value);
});
