console.log("running");

import { fetchPhoto } from "./api.js";



const container = document.querySelector("#view");

async function loadPhoto() {
    container.innerHTML= '<p class="loading">loading...</p>';

    try{
        const photos = await fetchPhoto(); //calls api.js fetchPhoto from imported
        console.log(photos);
        container.innerHTML = photos.map(photo =>   //photos in an array
            `   
            <article class="photo-card">        
            <h3> ${photo.title} </h3>
            <img src="https://picsum.photos/id/${photo.id}/300/200" alt="${photo.title}">
            </article>

            ` )
        .join("");  //combines everything into one HTML string.  without join mean , will appear in between the cards
    } catch(err){    //if somthing goes error catch will appear like internet off.
            container.innerHTML='<p class="error"> Could Not Load Photo. </p>';
            console.error(err);     //it will print actual error
    }
}
loadPhoto();  //calling the function without this one, nothing will happen
