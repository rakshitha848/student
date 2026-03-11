document.getElementById("studentForm").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let roll=document.getElementById("roll").value;
let email=document.getElementById("email").value;
let course=document.getElementById("course").value;

if(name==""||roll==""||email==""||course==""){
alert("Fill all fields");
return;
}

let student={
name:name,
roll:roll,
email:email,
course:course
};

let students=JSON.parse(localStorage.getItem("students"))||[];

students.push(student);

localStorage.setItem("students",JSON.stringify(students));

alert("Student Added");

document.getElementById("studentForm").reset();

});