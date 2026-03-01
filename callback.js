function calculator(a,b,callback){
    return callback(a,b);
}

 function add (a,b){
    return a+b;
 }

 function mulifly(a,b){
    return a*b;

 }

 let calculator1 = calculator(2,3,add)
 let calculator2 = calculator(2,3,mulifly)
 console.log(calculator1)
 console.log(calculator2)