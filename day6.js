
// import {userData} from "./data.js";

// let a=document.getElementById("empolyesData");

const alldata="https://jsonplaceholder.typicode.com/users";


let total=0;
let employee=[];

store();

async function store(){
    let call=await fetch(alldata);
    employee=await call.json();
    getData(employee);
}

async function refresh(){
    let form=document.getElementById("form");
    form.reset();
}



async function getData(data){
    // let response=await fetch(alldata);
    // let data=await response.json();
    // console.log(data);
    let employeeData=document.getElementById("empolyesData");
    employeeData.innerHTML="";

    data.forEach(employee => {
    
    employeeData.innerHTML +=`<tr>
    <td>${employee.id}</td>
    <td>${employee.name}</td>
    <td>${employee.email}</td>
    <td>${employee.username}</td>
    <td>${employee.phone}</td>
    <td class="">
        <button onclick="editRecord(${employee.id})" class="w-20 bg-green-700 text-white rounded-sm">Edit</button>
        <button onclick="deleterecord(${employee.id})" class="w-20 mt-3 mb-3 bg-red-700 text-white rounded-sm">Delete</button>
    </td>
    <tr>`
   
})
};

async function deleterecord(id){
    let data=await fetch(`${alldata}/${id}`,{
        method:"DELETE"
    })
    employee=employee.filter(emp=>emp.id!==id);
    getData(employee);
    refresh();  
   
}

async function Addemployee(){
    
    // console.log(employee.length);
    // alert("add employee");
    // console.log("add data+++++++++++++11");
    // console.log(empcount);
    let add=await fetch(alldata,
    {
        method:"POST",
        headers: {
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            name:document.getElementById("name").value,
            email:document.getElementById("email").value,
            username:document.getElementById("username").value,
            phone:document.getElementById("phone").value,
        })
    
    })
    let data=await add.json();
    let empcount=employee.length > 0 ? employee[employee.length - 1].id : 0;
    console.log(empcount);
    data.id=empcount+1;
    // console.log("add data+++++++++++++"+data);
    employee.push(data);
    getData(employee);
    refresh();
}



let updateid="";

async function editRecord(id){
    updateid=id;
    try{
        let res=employee.find(emp=>emp.id===id);
        document.getElementById("name").value=res.name;
        document.getElementById("email").value=res.email;
        document.getElementById("username").value=res.username;
        document.getElementById("phone").value=res.phone;
    }
    catch(error){
        console.log(error);
    }
    let addbtn=document.getElementById("addbtn");
    addbtn.hidden=true;

}



async function updateEmployee(){
    // alert("add employee");
    // console.log("add data+++++++++++++11");
  
    employee=employee.map(emp=>{
        // console.log(user);
        // console.log(emp.id+"=="+updateid);
        if(String(emp.id)===String(updateid)){
            return {
               
                 ...emp,
                 name:document.getElementById("name").value,
                 email:document.getElementById("email").value,
                 username:document.getElementById("username").value,
                 phone:document.getElementById("phone").value,
            };
        }
        return emp;
    });
     let addbtn=document.getElementById("addbtn");
    addbtn.hidden=false;
    getData(employee);
    refresh();
}

