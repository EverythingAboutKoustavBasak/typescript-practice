let fact_num:number=5
let total:number = 1

if(fact_num==0){
    total=1
}
else{
    while(fact_num>=1){
    total = total*fact_num
    fact_num=fact_num-1
}
}


console.log(total)