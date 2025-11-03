const buttton = document.getElementById('getLocation-button');

function gotLocation(position) {
    console.log(position)
}

function failedToGetLocation() {
    console.log('There was some issue')
}

buttton.addEventListener('click', async () => {
    navigator.geolocation.getCurrentPosition(gotLocation,failedToGetLocation)
})