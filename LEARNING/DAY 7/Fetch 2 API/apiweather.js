export async function weather(latitude, longitude){
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const response = await fetch(url);
    if(!response.ok){
        throw new Error("Unable to fetch...");
    }
    const data=await response.json();
    return data.current_weather;
}