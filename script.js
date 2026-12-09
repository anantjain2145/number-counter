let count = 0 
const display = document.getElementById("display")
display.innerHTML = count
function increment(){
    count++;
    display.innerHTML = count
}
function decrement(){
    count--;
    display.innerHTML = count;
}
function Reset(){
    let result = confirm("Are you sure you want to reset?");

    if (result) {
        count = 0;
        display.textContent = count;
        alert("Counter reset successfully!");
    }
}
