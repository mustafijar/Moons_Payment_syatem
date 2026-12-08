document.getElementById("loginbtn").addEventListener("click",function(e){
 e.preventDefault()
   console.log("Login Btn cliced") 
   const mobile = 17960607251
   const pin= 1234
     const mobileValue=document.getElementById("m-id").value
     const mobileNumberValueConvert = parseInt(mobileValue)
    
     const pinValue=document.getElementById("p-id").value
     const pinNumberValueConvert = parseInt(pinValue)

     console.log(mobileNumberValueConvert,pinNumberValueConvert)
  if(mobileNumberValueConvert===mobile && pinNumberValueConvert===pin){
    window.location.href="./home.html"
  }else{
    console.log("invaid pic")
    alert("invaild credential")
  }
})