function value(a,b, operator){
    const num1 = Number(a)
    if(isNaN(num1)){
        console.log("Enter Number Only...");
    }
    const num2 = Number(b)
    if(isNaN(num2)){
        console.log("Enter Number Only...");
    }

    if(operator==="+"){
        console.log("Result ", num1 ," ",operator," ",num2," : ", num1+num2 );
    }
    else if(operator==="-"){
        console.log("Result ", num1 ," ",operator," ",num2," : ", num1-num2 );
    }
    else if(operator==="*"){
        console.log("Result ", num1 ," ",operator," ",num2," : ", num1*num2 );
    }
    else if(operator==="/"){
        console.log("Result ", num1 ," ",operator," ",num2," : ", num1/num2 );
        }
    else{
        return "Invalid Operator";
    }
}
console.log(value(12,7,"+"));
console.log(value(12,7,"-"));
console.log(value(12,7,"*"));
console.log(value(12,7,"/"));
console.log(value(12,0,"/"));
console.log(value(12,7,"."));