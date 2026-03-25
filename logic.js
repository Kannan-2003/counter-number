let value = document.querySelector("h1");
let addOn = document.querySelector("#addition");
let subOn = document.querySelector("#subraction");
let clearOn = document.querySelector("#clear");
let count = 0 ;

addOn.addEventListener("click" , function(){
    count++;
    value.innerHTML = count;
});
subOn.addEventListener("click" , function(){
    count--;
    value.innerHTML = count;
})
clearOn.addEventListener("click", function(){
    count=0;
    value.innerHTML = count;
})

