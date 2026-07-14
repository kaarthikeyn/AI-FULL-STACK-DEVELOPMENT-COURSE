export async function location(cityName){
    const url = `https://nominatim.openstreetmap.org/search?q=${cityName}&format=json&limit=1`;
    const response=await fetch(url);
    if(!response.ok){
        throw new Error('Unable to fetch data');
    }
    const data = await response.json();
    if (data.length===0){
        throw new Error("Not Found The City")
    }
    return{
        lat:data[0].lat, lon:data[0].lon, name:data[0].display_name
    };
}