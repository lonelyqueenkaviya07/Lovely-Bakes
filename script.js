function showMore(){
    let hiddenCakes=document.querySelectorAll(".cake.hidden");
    let button=document.getElementById("moreBtn");
    if(hiddenCakes.length >0){
        hiddenCakes.forEach(function(cake)
        {
        cake.classList.remove("hidden");

    });
    button.innerText="Show Less";

}
else{
    let allcakes=document.querySelectorAll(".cake");
    allcakes.forEach(function(cake,index){
        if (index >=6){
            cake.classList.add("hidden");
        }
    });
    button.innerText="More Menu";
}
}