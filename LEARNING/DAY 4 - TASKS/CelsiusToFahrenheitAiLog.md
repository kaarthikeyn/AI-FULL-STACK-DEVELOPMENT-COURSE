# Celsius To Fahrenheit Ai Log

# My Code

function getInput(celsius){
    return ((celsius * 1.8) + 32 );
}
console.log("Celsius To Fahrenheit : ", getInput(32));
 
# Asked AI To 
Check this code


Validated conversion logic and identified misleading function naming
Validated conversion logic and identified misleading function naming
The formula is correct — (celsius × 1.8) + 32 is the standard Celsius-to-Fahrenheit conversion. For celsius = 32, it'll print 89.6, which is right (32°C = 89.6°F).

One thing worth fixing: the function name getInput is misleading — it's not getting any input, it's converting a value. A name like celsiusToFahrenheit would make the code self-documenting:

# Fixed Code

javascript
function celsiusToFahrenheit(celsius) {
    return (celsius * 1.8) + 32;
}
console.log("Celsius To Fahrenheit : ", celsiusToFahrenheit(32));
Minor style note: the extra space before the closing ) in + 32 ) is inconsistent — not a bug, just tidiness.

Everything else — logic, output — is solid.


Claude is AI and can make mistakes. Please double-check responses.
