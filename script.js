let employee=JSON.parse(localStorage.getItem('employee_list')) || []
let name=document.getElementById('name')
let age=document.getElementById('age')
let salary=document.getElementById('salary')
let job=document.getElementById('job')
let table=document.getElementById('table')
let search=document.getElementById('search')
let btn=document.getElementById('btn')
let drop_down=document.getElementById('dropdown')
let filtered_list = [...employee]
let edit=false
let edit_index=-1
btn.addEventListener('click',add)
drop_down.addEventListener('change',() => {
    filteremp(drop_down.value)
})
search.addEventListener('input',()=>{
    if(search.value==''){
        filtered_list=[...employee]
        render()
    }else{
        search_emp(search.value)
    }
})
function add(event){
    event.preventDefault()
    if(!name.value||!age.value||!salary.value||!job.value ){
        return alert("field is empty")
    }
if(edit){
        let emp = employee.find(x => x.id == edit_index)
        let index = employee.indexOf(emp)
        employee[index] = {...emp, name:name.value,
        age:age.value,
        job:job.value,
        salary:salary.value}
        localStorage.setItem('employee_list',JSON.stringify(employee))
        filtered_list = [...employee]
        edit_index = -1;
        clear()
        render(filtered_list)
        btn.innerText='submit'
        return
}
    let obj={
        id:Date.now(),
        name:name.value,
        age:age.value,
        salary:salary.value,
        job:job.value
    }
    employee.push(obj)
    localStorage.setItem('employee_list',JSON.stringify(employee))
    filtered_list = [...employee]
    render()
    clear()
}
function render(){
    table.innerHTML =`
     <tr>
            <th>ID.no</th>
            <th>Name</th>
            <th>Age</th>
            <th>Salary</th>
            <th>Job</th>
            <th>Action</th>
        </tr>
    `
    filtered_list.forEach(element => {
        table.innerHTML += `
        <tr>

        <td>${element.id}</td>
        <td>${element.name}</td>
        <td>${element.age}</td>
        <td>${element.salary}</td>
        <td>${element.job}</td>
        <td>
        <button style="height:20px" onClick='setedit(${element.id})'>${edit_index===element.id ? 'cancel' : 'edit'}</button> 
        <button style="height:20px" onClick='deleteemp(${element.id})'>delete</button> 
        </td>
        </tr>
        `
    });
}
function clear(){
    name.value=''
    age.value=''
    salary.value=''
    job.value=''
}
function search_emp(q){
    let query=q.toLowerCase()
     filtered_list=employee.filter((x)=>{
        if(x.name.includes(query)||x.age.includes(query)||x.salary.includes(query)||x.job.includes(query))
        return x
    })
    render()
}

function filteremp(q){
    if(q==="All"){
    filtered_list=employee
    render()
    }
    else{
    filtered_list = employee.filter((x) => x.job == q)
    render()
    }
}

const  deleteemp = (id) => {
    let okaytodelete = confirm('Are you sure to delete')
    if(!okaytodelete){
        return;
    }
    employee = employee.filter((emp) => {
        return emp.id !== id
    })
    localStorage.setItem('employee_list',JSON.stringify(employee))
    filtered_list = [...employee]
    render()
}
function setedit(id){
    if(edit){
        edit=false
        edit_index=-1
        render()
        clear()
        btn.innerText='submit'
        return
    }
    edit=true
    edit_index=id
    let emp=employee.find((x)=>x.id==id)
    name.value=emp.name
    age.value=emp.age
    salary.value=emp.salary
    job.value=emp.job
    btn.innerText='update'
    render()
}
render()