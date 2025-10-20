const cidadeInput = document.getElementById("cidadeInput");
const buscarBtn = document.getElementById("buscarBtn");
const container = document.getElementById("container");

const apiKey = "1153aafe0a6343a4fc9528b857b4a5e3";

buscarBtn.addEventListener("click", () => {
  const cidade = cidadeInput.value.trim();
  if (cidade === "") {
    alert("Digite o nome de uma cidade!");
    return;
  }
  obterPrevisaoTempo(cidade);
});

function obterPrevisaoTempo(cidade) {
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${apiKey}&units=metric&lang=pt_br`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Cidade não encontrada");
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
      container.classList.remove("escondido");

      document.getElementById("cidade").innerText = data.name;
      document.getElementById("descricao").innerText = data.weather[0].description;
      document.getElementById("temperatura").innerText = `${Math.round(data.main.temp)}°C`;
      document.getElementById("sensacao").innerText = `${Math.round(data.main.feels_like)}°C`;
      document.getElementById("umidade").innerText = `${data.main.humidity}%`;
      document.getElementById("vento").innerText = `${data.wind.speed} m/s`;
      document.getElementById("pressao").innerText = `${data.main.pressure} hPa`;

      const icone = data.weather[0].icon;
      document.getElementById("iconeClima").src = `https://openweathermap.org/img/wn/${icone}@2x.png`;
    })
    .catch((error) => {
      alert("Erro: " + error.message);
      container.classList.add("escondido");
    });
}
