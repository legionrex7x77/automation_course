// Objects

var customer = {
    firstName: 'John',
    lastName: 'Smith',
    cars : ["Volvo", "Toyota", "Tesla"]
}

console.log(customer)

//printing just lastname from the array

console.log(customer['lastName'])

//changing the value within an array

//option 1 dot notation

customer.lastName = 'Jones'
console.log(customer.lastName)

//option 2 bracket notation

customer['lastName'] = 'Pringles';

console.log(`${customer.firstName} ${customer.lastName}`)

//arrays

var car = ["Volvo", "Toyota", "Tesla"]
console.log(car[0]) // print Volvo
console.log(car[1])// print Toyota

//overwrite

car[1] = "BMW"
console.log(car)

//get values from an object
console.log(customer.cars[2])