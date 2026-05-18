function myFunction(){
    var x = document.getElementById("pass");
    if (x.type=== "password" ){
      x.type= "text";
    }else{
       x.type= "password";
    }
}
function form(){
    var y = document.getElementById("email");
    var z = document.getElementById("pass");
    if (!y.includes("@")){
      alert("Invalid Email");
    }
    else if (z.length<6){
      alert("Invalid Email");
    }
    
}



