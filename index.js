// Task 1 : Array Manipulation Basics

let shoppingList = []

function addItem(item, shoppingList){
    shoppingList.push(item)

    return shoppingList

}

function removeLastItem(shoppingList){
    if(shoppingList.length > 0){
        shoppingList.pop()
        return shoppingList
    } 
} 

function displayList(shoppingList){
    shoppingList.forEach( x => {
        console.log(x);
    });
}


addItem('bananas', shoppingList)
addItem('Monster Energy Guava', shoppingList)
addItem('Samsung galaxy fold 8', shoppingList)
addItem("Welch's Fruit Snacks", shoppingList)
displayList(shoppingList)

removeLastItem(shoppingList)
displayList(shoppingList)