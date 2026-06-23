let employee = {
    name: "Nandhakumar",
    age: 27,
    department: "IT",
    salary: 30000,
    experience: 2
};

for (let key in employee) {
    console.log(key + " : " + employee[key]);
}
