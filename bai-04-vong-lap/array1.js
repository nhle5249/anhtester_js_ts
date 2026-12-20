const basket = ['apple', 'banana', 'orange', 'grape', 'kiwi'];

console.log(basket.length); // Output: 5

console.log(basket[0]); // Output: apple

console.log(basket[basket.length - 1]); // Output: kiwi

basket.push('mango');   // Add 'mango' to the end of the array

const removedItem = basket.pop(); // Remove the last item from the array

console.log(removedItem); // Output: mango  

console.log(basket); // Output: ['apple', 'banana', 'orange', 'grape', 'kiwi']

// Delete
basket.splice(2, 1); // Remove 1 item at index 2 (orange)

console.log(basket); // Output: ['apple', 'banana', 'grape', 'kiwi']