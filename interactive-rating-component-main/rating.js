const ratingButton =document.querySelectorAll(".rating")
const submitButton = document.querySelector (".submit")
const submitMessage = document.querySelector(".submitMessage")
const selectedRating = document.getElementById("selectedRating")
let ratingValue =null

    ratingButton.forEach(button =>{
    button.addEventListener("click", ()=>{
        ratingValue= button.getAttribute("data-action")
        selectedRating.textContent = ratingValue
    })

})
    
submitButton.addEventListener("click", (e)=>{
    e.preventDefault()
    if(ratingValue){
    submitMessage.classList.remove("hidden")
    }
    else{
        alert("Please select a rating")
    }
}
)