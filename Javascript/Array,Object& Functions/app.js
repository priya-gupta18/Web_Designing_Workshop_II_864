//array datatype
//let numbers = [1,2,3,4,5];
//console.log(numbers[0]);
//console.log(number[1]);
//console.log(number[2]);
//console.log(number[3]);

//normal function
//function multiply(a,b){
  //  return a*b;
//}
//function expression
//let divide = function(a,b){
  //  return a/b;
//}
//console.log(divide(10,2));
//let fruit = ["apple","banana","cherry"];
//fruit.forEach((fruit) =>console.log(fruit))


//let animals = ["dog","cat","rabbit"];
//animals.forEach(animal)

//const sum =(a,b)=>(a+b);
 //console.log(sum(2,3));

//let evenNumber = [1,2,3,4,5];
//let filteredEvenNumbers = evenNumbers.
//filter(num=>num%2==0);
//console.log(filteredEvenNumbers);//[2,4]

//let sum = [1,2,3,4,5];
//let total=
//sum.reduce((accumulator,currentValue)
 //=> accumulator+currentValue,0);
//console.log(total);

let students = [
    {name:"Alice",marks:85},
    {name:"Bob",marks:92},
    { name: "charlie",marks:78}

];
let marks = students.map(students =>students.marks);
console.log(marks);

let names = students.map(students => students.name);
console.log(names);

let topStudents = students.filter
(students => students.marks >80);
console.log(topStudents);

let totalMarks = students.reduce
((acc, students) => acc + students.marks,0);
console.log(totalMarks);