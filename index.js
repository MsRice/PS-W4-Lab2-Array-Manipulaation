// Task 1 : Array Manipulation Basics

let shoppingList = []

function addItem(item){
    shoppingList.push(item)

}

function removeLastItem(){
    if(shoppingList.length > 0){
        shoppingList.pop()
    } 
    console.log(shoppingList);

} 

function displayList(){
    shoppingList.forEach( x => {
        console.log(x);
    });
}

// addItem('bananas')
// addItem('Monster Energy Guava')
// addItem('Samsung galaxy fold 8')
// addItem("Welch's Fruit Snacks")
// displayList()
// removeLastItem()
// displayList()



// Task 2 : Filter and Search an Array

function addItem_withFilter(item){

    for(x = 0 ; x <= shoppingList.length ; x++){
        if(item === shoppingList[x]){
            return shoppingList
        }
    }

    shoppingList.push(item)
    
    
    
}

function filterItems(searrchParam){
    let searchedResults = shoppingList.filter(item =>
        item.includes(searrchParam)
    )
    console.log(searchedResults);
}


// addItem_withFilter('bananas')
// addItem_withFilter('bananas')
// addItem_withFilter('Monster Energy Guava')
// displayList()
// addItem_withFilter('Samsung galaxy fold 8')
// addItem_withFilter("Welch's Fruit Snacks")
// displayList()
// addItem_withFilter('carrot')
// displayList()
// filterItems('h')
// filterItems('t')




// Task 3 : Render the List in the Browser
//Re-created some funtions here, for the assignment, and these for functionallity 

function itemstolist(){
    event.preventDefault()
    const entered_item = document.getElementById("add_item").value
    console.log(entered_item);
    addItem_withFilter(entered_item)

    renderList()
}

function removeLastItemhtml(){
    if(shoppingList.length > 0){
        shoppingList.pop()
    } 
    console.log(shoppingList);

    renderList()

} 
function renderList(){
    const shoppingListWrapper = document.querySelector(".shopping-list--wrapper") 

    const listHTML = shoppingList.map((item) => {
        return `<li>${item}</li>`
    }).join("");

    shoppingListWrapper.innerHTML = listHTML
}
