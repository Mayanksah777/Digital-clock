setInterval(()=>{
   const time= new Date().toLocaleTimeString();
    document.getElementById("cool").innerHTML = time;
},1000)