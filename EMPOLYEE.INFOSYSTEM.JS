let employeeName = "nandhakumar";
let employeeAge = 28;
let employeeDepartment = "HR";
let employeeSalary = 35000;

let employee = {
    name: employeeName,
    age: employeeAge,
    department: employeeDepartment,
    salary: employeeSalary
};

console.log(employee);

if (employee.salary > 30000) {
    console.log("Eligible for Bonus");
} else {
    console.log("Not Eligible");
}
