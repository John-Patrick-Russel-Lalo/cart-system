const getData = async () => {
    const phil = await fetch('https://restcountries.com/v3.1/name/philippines')
    const japan = await fetch('https://restcountries.com/v3.1/name/japan')
    const thai = await fetch('https://restcountries.com/v3.1/name/thailand')
    const korea = await fetch('https://restcountries.com/v3.1/name/korea')
    const philRes = await phil.json()
    const japanRes = await japan.json()
    const thaiRes = await thai.json()
    const koreaRes = await korea.json()
    return [philRes, japanRes, thaiRes, koreaRes]
}

getData().then((data) => {
    console.log(data)
})


