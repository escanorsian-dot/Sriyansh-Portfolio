function goToPage(url){
  console.log("GOING TO:", url); // 🔥 ADD THIS

  const transition = document.getElementById("transition");

  if(!transition){
    console.log("NO TRANSITION DIV");
    return;
  }

  transition.classList.add("active");

  setTimeout(()=>{
    window.location.href = url;
  }, 500);
}

function goBack(){
  const transition = document.getElementById("transition");

  if(transition){
    transition.classList.add("active");
  }

  setTimeout(()=>{
    if(document.referrer){
      window.history.back();
    } else {
      window.location.href = "index.html";
    }
  }, 500);
}