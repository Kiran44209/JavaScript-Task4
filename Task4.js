//Level 1- Variable & Operator
//1 . Salary Calculator
let salary = 30000;
let bonus = 5000;
let tax = 2000;
let finalsalary = salary + bonus - tax;
console.log("Finalsalary : " + finalsalary);

//2.Predict the Output
let a =10;
let b = a++;
let c = ++a;
console.log(a);
console.log(b);
console.log(c);

//3.Logical Operator
//console.log(10 > 5 && 20 < 10 || 5 === "5");  //False
// 10 > 5 true && 20 < 10 false || 5 === "5" false
//false || false     //Flase
//console.log(10 < 5 || 20 >= 20 && 5 == "5");  //True
// 10 < 5 False || 20 >= 20 true && 5 == "5" true
// False || true   //true
//console.log(!(10 > 5));                       //false
// 10 > 5 =  true  ! invert true to  false   

//level 2 - Condition
//4. ATM Withdrawal
let balance = 10000;
let withdrawal = 2500;
if(withdrawal <= 0){
    console.log("Error : withdrawal amount must be greater than 0.");
}
else if(withdrawal > balance){
    console.log("Error : Insufficient funds in your account.");
}
else if(withdrawal % 100 !==0){
    console.log("Error : withdrawal must be multiple of 100.");
}
else{
    balance = balance - withdrawal;
    console.log("Withdrawal Successfully");
    console.log("Remaining Balanace : " + balance);
}

//5.Student Grade
let mark = 78;
if(mark >=90 && mark <=100){
    console.log("Grade: A");
}
else if(mark >=80 && mark <=89){
    console.log("Grade: B");
}
else if(mark >=70 && mark <=79){
    console.log("Grade : C");
}
else if(mark >=60 && mark <=69){
    console.log("Grade : D");
}
else {
    console.log("fail");
}

//6.Nested Login
let username = "admin";
let password = "1234";
let otp = 5555;
if(username ==="admin"){
    if(password ==="1234"){
        if(otp ===5555){
            console.log("Login Successfully");
        } else {
            console.log("Invalid otp");
        } 
    } else {
        console.log("Invalid password");
    }
} else {
    console.log("Invalid username");
}

//Loops
//7.Number Pattern
for(let i = 1; i <=10 ; i++){
    console.log(i);
}

//8.Multiplication
let num = 7;
for(let i = 1; i <= 10; i++){
    console.log(num + " x " + i + " = " + (num * i));
}

//9.reverse Counting 

let i = 10;
while( i >= 0){
    console.log(i);
    i--; 
}

//10. OTP System
let correctOTP = 1234;
let attempts = 0;
while (attempts < 3) {
    let otp = Number(prompt("Enter OTP:"));
    attempts++;
    if (otp === correctOTP) {
        console.log("OTP verified");
        break;
    } else {
        console.log(attempts);
        console.log("Incorrect OTP");
    }
    if (attempts === 3) {
        console.log("Account blocked");
    }
}

//Level 4 - Arrays and Objects
// 11.Array Search 
let fruits = ["apple","banana","orange","grapes","mango"];
for(let i = 0; i < fruits.length; i++){
    console.log(fruits[i]);
}
console.log("First fruit:" + fruits[0]);
console.log("Last fruit:" + fruits[fruits.length - 1]);

//12.Object Details
let employee = {
    name : "kiran",
    empId : "STK-100",
    role : "Developer",
    salary : 45000,
}
for(let key in employee){
    console.log(key + " : " + employee[key]);
}

//Level 5 -Functions
//13. Calculator Function
function Calculator(c,d,opeartor){
    switch(opeartor){
        case "+":
            return c + d;
        case "-":
            return c - d;
        case "*":
            return c * d;
        case "/":
            return c / d;
        case "%":
            return c % d;
        default:
            return "Invalid Operator";
    }
}
console.log(Calculator(20,5,"+"));
console.log(Calculator(20,5,"-"));
console.log(Calculator(20,5,"*"));
console.log(Calculator(20,5,"/"));
console.log(Calculator(20,5,"%"));

//14.Employee Salary
function salaryDetails(salary,bonus){
    return salary + bonus;
}
console.log(salaryDetails(40000,5000));

//15.Function with Default Parameter
function employee1(name,role = "Trainee"){
console.log("Name: " + name);
console.log("Role: " + role);
}
employee1("Lucky");
employee1("Kamal","Software Developer");

//Level 6 - Advanced Fuctions
//16.Callback Task
function calculate(a,b,callback){
    callback(a,b);
}
function add(a,b){
    console.log("Addition: " + (a + b));
}
function sub(a,b){
    console.log("Subtraction: " + (a - b));
}
function mul(a,b){
    console.log("Multiplication: " + (a * b)); 
}
function div(a,b){
    console.log("Division: " + (a / b));
}
calculate(10,5,add);
calculate(10,5,sub);
calculate(10,5,mul);

//17.Generator task
function* rewards(){
    yield "100rs Cashback";
    yield "10% Discount";
    yield "500rs Cashback";
    yield "20% Discount";
    yield "Better Luck Next Time";
}
let reward = rewards()
console.log(reward.next().value);
console.log(reward.next().value);
console.log(reward.next().value);
console.log(reward.next().value);
console.log(reward.next().value);

//Level 7 — Spread / Rest / Destructuring
//17.Spread Operator
let frontend = ["HTML","CSS","Javascript"];
let backend = ["Node","Express","MangoDB"];
let fullstack = [...frontend, ...backend];
console.log(fullstack);

//18.Array Destructing
let student =["arun","Ece",8.5,"Developer"];
let [name,department,cgpa,role] = student;
console.log("Name: " + name);
console.log("Department: " + department);
console.log("CGPA: " + cgpa);
console.log("Role: " + role);

//19.nested object destructing 
let company = {
    name: "Stackly",
    employee3: {
        name:"Arun",
        department1:"Developer",
        salary:50000,
    }
};
let {
    employee3: {
        name: employeeName,
        department1: employeerole,
        employeesalary
    }
} = company
console.log(employeeName);
console.log(employeerole);
console.log(employeesalary);

//Final Challenge - Mini Project
let students = [
    {
        name:"Arun",
        department:"ECE",
        mark:85,
    },
    {
        name:"Kamal",
        department:"CSE",
        mark:72,
    },
    {
        name:"Livin",
        department:"ECE",
        mark:92,
    }
];
// 1.Print all students
function printStudents(){
    console.log("All Students:");
    for(let student in students){
        let{name,department,mark} =student;
        console.log(name +  " -" + department + " - " + mark);
    }
}
//Print ECE students
function printEce(){
    console.log("ECE students:");
    for(let student of students){
        let{name,department,mark} =student;
        if(department === "ECE"){
             console.log(name +  " -"  +  mark);
        }
    }
}
//3.Students above 80
function above80() {
    console.log("Students above 80:")
    for (let student of students) {
        let { name, mark } = student;
        if (mark > 80) {
            console.log(name + " - " + mark);
        }
    }
}

// 4. Total Marks
function totalMarks() {
    let total = 0;
    for (let student of students) {
        let { mark } = student;
        total = total + mark;
    }
    return total;
}

// 5. Average
function averageMarks() {
    let average = totalMarks() / students.length;
    console.log("Average Marks: " + average);
}

// 6. Highest marks
function highestMark() {
    let highest = students[0].mark;
    for (let student of students) {
        let { mark } = student;
        if (mark > highest) {
            highest = mark;
        }
    }
    console.log("Highest Mark: " + highest);
}

// 7. Lowest mark
function lowestMark() {
    let lowest = students[0].mark;
    for (let student of students) {
        let { mark } = student;
        if (mark < lowest) {
            lowest = mark;
        }
    }
    console.log("Lowest Mark: " + lowest);
}

// Calling functions
printStudents();
printEce();
above80();
console.log("Total Marks: " + totalMarks());
averageMarks();
highestMark();
lowestMark();






