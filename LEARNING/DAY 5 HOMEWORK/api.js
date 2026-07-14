// console.log("loaded");

export async function fetchPhoto(){
    const  response = await fetch(      //fetch- it will sends a request to the internet
        "https://jsonplaceholder.typicode.com/photos?_limit=0"  //APi Link
    );

    if(!response.ok){  //checks the request succeed. if not this function will goes 
        throw new Error(response.status);       //if thee website gives 404 or 500 , the error goes to catch inside script.js
    }
    return response.json();  //converts that json into js arr/object
}