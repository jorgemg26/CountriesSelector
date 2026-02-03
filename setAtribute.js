document.addEventListener("DOMContentLoaded", function(){

    //Obect that links each country with its image
    const images = {
        France: "france.jpg",
        Italy: "italy.jpg",
        Germany: "germany.jpg",
        Portugal: "portugal.jpg",
        Spain: "spain.jpg"
    };

    //Select element where the user chooses a country
    const select = document.getElementById("country");
    //Paragraph where we show the text message
    const text = document.getElementById("destinationText");
    //Image element that will change depending on the country
    const image = document.getElementById("destinationImage");

    //This function changes when the selected option changes
    select.addEventListener("change", function(){
        const country = select.value;                           //Gets the value of the selected option

        //If no country is selected, the option is empty
        if (country === " "){
            text.innerText = "Choose a country";
            image.setAttribute("src", " ");
        }
        //If a country is selected, shows the selected option in the text and in the image
        else{
            text.innerText = "Your destination is: " + country;
            image.setAttribute("src", images[country]);
        }
    });

});