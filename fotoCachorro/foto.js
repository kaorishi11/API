const fotosCachorro = document.querySelectorAll('.fotoCachorro');

async function fetchFotoCachorro() {
    try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        const data = await response.json();
        return data.message;
    } catch (error) {
        console.error('Erro', error);
        return null;
    }
}

fotosCachorro.forEach(async (imgElement) => {
    const imageUrl = await fetchFotoCachorro();
    if (imageUrl) {
        imgElement.src = imageUrl;
    }
});
