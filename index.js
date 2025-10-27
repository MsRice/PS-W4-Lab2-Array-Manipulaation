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


// addItem('bananas', shoppingList)
// addItem('Monster Energy Guava', shoppingList)
// addItem('Samsung galaxy fold 8', shoppingList)
// addItem("Welch's Fruit Snacks", shoppingList)
// displayList(shoppingList)

// removeLastItem(shoppingList)
// displayList(shoppingList)



// Task 2 : Filter and Search an Array

function addItem_withFilter(item, shoppingList){

    for(x = 0 ; x <= shoppingList.length ; x++){
        if(item === shoppingList[x]){
            return shoppingList
        }
    }

    shoppingList.push(item)
    
    return shoppingList
    
}

function filterItems(searrchParam , shoppingList){
    let searchedResults = shoppingList.filter(item =>
        item.includes(searrchParam)
    )
    console.log(searchedResults);
}


// addItem_withFilter('bananas', shoppingList)
// displayList(shoppingList)
// addItem_withFilter('bananas', shoppingList)
// addItem_withFilter('Monster Energy Guava', shoppingList)
// addItem_withFilter('Samsung galaxy fold 8', shoppingList)
// addItem_withFilter("Welch's Fruit Snacks", shoppingList)
// displayList(shoppingList)
// addItem_withFilter('carrot', shoppingList)
// displayList(shoppingList)

// filterItems('w' ,shoppingList)
