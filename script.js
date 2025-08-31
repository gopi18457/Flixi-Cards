let container=document.querySelector(".container");
let frames=document.querySelectorAll(".frame");
container.addEventListener("click",(event)=>{
    deleteFocusClass();
    event.target.classList.add("first")
    
});
function deleteFocusClass(){
    frames.forEach((frame)=>{
        frame.classList.remove("first");
    });
}