document.addEventListener('DOMContentLoaded', ()=>{
    const form=document.getElementById("form")
    const input = document.getElementById("clima-input")
    const weatherdatadiv = document.getElementById("weather-cl")
    const loadingmessage=document.getElementById("mensaje-de-carga")
    const errormessage = document.getElementById("error-message")

    const APIS_KEY = 'e6204aee6eda26c79c7c23e752a1144e';

    form.addEventListener('submit', handleFormsubmit)

    async function handleFormsubmit(event){
        event.preventDefault();

        const city = input.value.trim();

        if(city === ''){
            showerror('por favor, ingrese el nombre de la ciudad')
            return;

         


        }

        await fetchWeatherdata(city);



    }
        
    async function fetchWeatherdata(cityname){
        //mostrar el indicador de carga/ocultar los errores y limpiar los datos
        showLoading();
        hideError();
        clearwheatherdata();

    
            

        try{

            const APurl =`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&units=metric&appid=${APIS_KEY}`
            
          


            //HACER LA SOLICITUD HTTP GET Y ESPERAR LA RESPUESTA
         const respuesta = await fetch(APurl)
         //verificar si la respuesta de la apis fue exitosa
         if(!respuesta.ok){
            // si la re4spues no es ok, enviar un mensaje de ewrror a la apis
            const errord = await respuesta.json();
            throw new Error(errord.message || 'error al obtener los datos del clima')
          }

         //convertir la respues a formato json

         const Data = await respuesta.json();

         //oculatr carga y mostrar los datos en la pagina

         hideLoading();
         displayweatherData(Data);


        }catch(error){
            hideLoading()
            showerror(`error al obtener el clima:${error.message}-ingrese otro nombre`)
        }

        
    }

    function showLoading(){
        loadingmessage.classList.remove('hidden')
    }

    function hideLoading(){
        loadingmessage.classList.add('hidden')
    }

    function showerror(message){
        errormessage.textContent = message;
        errormessage.classList.remove('hidden')
    }

    function hideError(){
        errormessage.classList.add('hidden')
    }

    function clearwheatherdata(){
        weatherdatadiv.innerHTML='';

    }

    function displayweatherData(Data){
        //desestructurar los datos que necesitamos del objeto json
        const{name}= Data;
        const {temp, humidity} =Data.main
        const{description , icon} = Data.weather[0];
        const{speed} = Data.wind



         //CREAR LA URL DEL ICON DEL CLIMA
        const iconurl = `https://api.openweathermap.org/img/wn/${icon}@2x.png`;

         //crear HTML dinamico usando templates literal

        const weatherhtml =`
        <h1>clima en ${name}</h1>
        <img src="${iconurl}" alt="${description}"></img>
        <p><strong>Temperatura:</strong>${temp}ºC</p>
        <p><strong>Humedad:</strong>${humidity}%</p>
        <p><strong>Speed:</strong>${speed}m/s</p>`;

        weatherdatadiv.innerHTML = weatherhtml;
    }

   

})