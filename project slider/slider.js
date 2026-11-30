

new slider( {
    el : document.querySelector("#sliders"),
    suslider: 'slider',
    currentSlider : slider => {
        console.log(slider);
    },
    auto : 3000
})