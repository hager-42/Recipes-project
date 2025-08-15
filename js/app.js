let allRecipes=document.querySelector(".allrecipes")


function getAllData(link) {

    allRecipes.innerHTML = ""

    let req = new XMLHttpRequest();
    req.open("GET", link, true);
    req.onload = () => {
        if (req.readyState == 4 &&req.status == 200) {
            let response=JSON.parse(req.responseText);
            let data=response.recipes;

            // console.log(data);

            data.map ((r) =>{
                allRecipes.innerHTML+=`
                    <div class="recipe">
                        <img src="${r.image}">
                        <h3>${r.name}</h3>
                        <p><span>instructions:</span> ${r.instructions}</p>
                        <button> See Recipe <i class="fa-solid fa-angles-right"></i></button>
                    </div>
                `
            })
            if(data.length==0){
                allRecipes.innerHTML=`
                <div class="warning">
                    <h3 >This recipe does not exist.</h3>
                </div>
                `
            }
        }else{
            alert("error")
        }
    };
    req.send();
}


let allLink = "https://dummyjson.com/recipes";
getAllData(allLink);

let searchInput=document.querySelector("input")
searchInput.addEventListener("input" , ()=>{
    let newLink=`https://dummyjson.com/recipes/search?q=${searchInput.value}`
    getAllData(newLink)

})


