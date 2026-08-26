document.addEventListener("DOMContentLoaded", function (){
    const pokeButton = document.getElementById("poke-button");
    const yugiButton = document.getElementById("yugi-button");

    pokeButton.addEventListener("click", async function () {
        try {
            let pokeInputText =
                    document.getElementById("pokemon").value;  

            if (!pokeInputText){
                return alert ("Campo de nome/id vazio!");
            }

            let resposta = await fetch(
                `
                https://pokeapi.co/api/v2/pokemon/${pokeInputText}/

                `
            );

            let dados = await resposta.json();


            let pokeImage = document.getElementById("poke-img");
            pokeImage.src = dados.sprites.front_default;
        } catch (error) {
            
        }
    });

    yugiButton.addEventListener ("click", async function () {
        try {
            const yugiInputText = 
                document.getElementById("yugioh").value;

            if(!yugiInputText){
                return alert("Campo vazio!");
            }

            const resposta = 
                await fetch(`
                    https://db.ygoprodeck.com/api/v7/cardinfo.php?name=${yugiInputText}
                    `);
                const dados = await resposta.json();

                let yugiImage = document.getElementById("yugi-img");
                
                if(dados.data && dados.data.length > 0) {
                    yugiImage.src = dados.data[0].card_images[0].image_url;
                }
                else{
                    alert("Carta não encontrada!");
                }   


        } catch (error) {
            console.log("Erro: " + error);
        }
    });

});