 function getApi(){

    var xhttp = new XMLHttpRequest;

    xhttp.onreadystatechange=function(){

        if(this.readyState==4&& this.status==200){
            var result = this.responseText;
            var API = JSON.parse(result);
            var ali = API.recipes;

            var mytext ="";

            for(var i=0; i<ali.length; i++){
                var cartoona = `
                <div class="col-md-4 text-center mb-5">
                    <img src=${ali[i].image_url} class="w-100" style="height:350px">
                    <h4>${ali[i].title}</h4>
                    <h6>${ali[i].social_rank}</h6>
                    <h6>${ali[i].recipe_id} </h6>
                    <h6>${ali[i].publisher_url}$</h6>
                </div>
                `;
                mytext = mytext+cartoona;
            }

            document.querySelector(".test").innerHTML = mytext;
        }
    }

        xhttp.open("GET","https://forkify-api.herokuapp.com/api/search?q=pizza",true);
        xhttp.send();

    }
    getApi(); 

    // ============================================================================
    // ============================================================================
    // ============================================================================


  /* second Way */

 /* // Fetche....then

// fetch('https://dummyjson.com/products')
//     .then(function (element) {
//         return element.json();
//     })
//     .then(function (mohamed) {
//         var ali = mohamed.products;
//         var mytext = "";

//         for (var i = 0; i < ali.length; i++) {
//             var cartoona = `
//                 <div class="col-md-4 text-center mb-5">
//                     <img src=${ali[i].images[0]} class="w-100" style="height:350px">
//                     <h4>${ali[i].title}</h4>
//                     <h6>${ali[i].category}</h6>
//                     <h6>${ali[i].rating} of 5</h6>
//                     <h6>${ali[i].price}$</h6>
//                 </div>
//                 `;
//             mytext = mytext + cartoona;
//         }

//         document.querySelector(".test").innerHTML = mytext;
//     }

// ) */

     // ============================================================================
     // ============================================================================
    // ============================================================================

/* Third Way */

/* // async function getApi() {
//     var element = await fetch('https://dummyjson.com/products')
//     var mohamed = await element.json();
//     var ali = mohamed.products;
//     var mytext = "";

//     for (var i = 0; i < ali.length; i++) {
//         var cartoona = `
//                 <div class="col-md-4 text-center mb-5">
//                     <img src=${ali[i].images[0]} class="w-100" style="height:350px">
//                     <h4>${ali[i].title}</h4>
//                     <h6>${ali[i].category}</h6>
//                     <h6>${ali[i].rating} of 5</h6>
//                     <h6>${ali[i].price}$</h6>
//                 </div>
//                 `;
//         mytext = mytext + cartoona;
//     }

//     document.querySelector(".test").innerHTML = mytext;

// }
// getApi(); */