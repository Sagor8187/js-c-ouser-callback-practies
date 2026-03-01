function counter(){
    let count = 0;
    return ()=>{
        count++;
        console.log(count);
    }
}
let count = counter();

count()
count()
count()
