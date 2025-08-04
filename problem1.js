// /** Problem -01 ( Divide the Asset ) */
// var area = 2060;
// //write your code here
// if (area > 0 && area <= 1000000000) {
//    var share = area / 2;
//    console.log(share);
// } else {
//    console.log("Invalid input");
// }


// /** Problem -02 ( Cycle or Laptop ) */
// var money = 10000;
// //write your code here
// if (money >=25000 && money <=1000000000) {
//    console.log("Laptop");
// }
// else if (money >= 10000 && money <= 1000000000) {
//    console.log("Cycle");
// }
// else if (money <= 9999 && money <= 1000000000) {
//    console.log("Chocolate");
// }



// /** Problem -03 ( Medicine Planner ) */
// var lastDay = 6;
// //write your code here
// for (var day = 1; day <= lastDay; day++) {
//   if (day % 3 === 0) {
//     console.log(day + " - medicine");
//   } else {
//     console.log(day + " - rest");
//   }
// }



// /** Problem 04 - Delete / Store */
// var fileName ="slipdf.txt";
// // write your code here
// if (
//     fileName.startsWith("#") ||
//     fileName.endsWith(".pdf") ||
//     fileName.endsWith(".docx")
// ) {
//     console.log("Store");
// } else {
//     console.log("Delete");
// }



// /** Problem 05 - ( PH Email Generator )  */
// var student= { name: "mewo" , roll: 96 ,department: "cse" };
// //write your code here
// var email = student.name + student.roll + "." + student.department + "@ph.ac.bd";
// console.log(email)



/** Problem 06 : (Current Salary) */
var experience = 3;
var startingSalary = 15000;
// write your code here
for (var i = 0; i < experience; i++) {
  startingSalary += startingSalary * 0.05;
}

console.log(startingSalary.toFixed(2));