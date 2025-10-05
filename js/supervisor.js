'use strict'

const fNameInput = document.getElementById("fNameInput");
const emailInput = document.getElementById("emailInput");
const phone = document.getElementById("phone");
const selectClub = document.getElementById("club");
const departement = document.getElementById("departement");
const saveBtn = document.getElementById("saveBtn");
const tBody = document.getElementById("tBody");

const fNameUpdate = document.getElementById("fNameUpdate");
const emailUpdate = document.getElementById("emailUpdate");
const phoneUpdate = document.getElementById("phoneUpdate");
const selectclubsupdate = document.getElementById("clubsupdate");
const updatedepartement = document.getElementById("updatedepartement");

const updateBtn = document.getElementById("updateBtn");
let globalElement ='';
let globalIndex ='';

let arrAdmin=[];





/* Add function */

function addAdmins(){
    let admin = {
        name : fNameInput.value,
        email : emailInput.value,
        club : selectClub.options[selectClub.selectedIndex].text,
        phone : phone.value,
        departement : departement.value
    }
    arrAdmin.push(admin);
    clear()
    displayAdmin()
    $('#createModel').modal('hide');
}

/*clear function */

function clear(){
    fNameInput.value=null;
    emailInput.value=null;
    phone.value=null;
    departement.value = null;
}
/* display function */
function displayAdmin(){
    let showAdmin = ``;
    arrAdmin.forEach((element , index)=>{
         globalElement = element;
       showAdmin +=
        `
            <tr>
                <th>${index +1}</th>
                <td>${element.name}</td>
                <td>${element.email}</td>
                <td>${element.phone}</td>
                <td>${element.departement}</td>
                <td>${element.club}</td>
                <td><span class='badge bg-success'>نشط</span></td>
                <td>
                    <button class="btn btn-warning ms-2" onclick='updateAdmin(${index})' data-bs-toggle="modal" data-bs-target="#updateModel">تعديل</button>
                    <button class="btn btn-danger"  onclick='deleteAdmin(${index})' >حذف</button>
                </td>
            </tr>
        `
    })
  
    tBody.innerHTML = showAdmin;
}
/*delete function */

function deleteAdmin(deleteIndex){
    arrAdmin.splice(deleteIndex,1);
    displayAdmin()
}

/* update function */
function updateAdmin(index){
    globalIndex = index;
    fNameUpdate.value = globalElement.name,
    emailUpdate.value = globalElement.email,
    phoneUpdate.value = globalElement.phone,
    updatedepartement.value = globalElement.departement
}

/*save function */
function saveAdmin(updateIndex){
    let admin = {
        name : fNameUpdate.value,
        email : emailUpdate.value,
        club : selectclubsupdate.options[selectclubsupdate.selectedIndex].text,
        phone : phoneUpdate.value,
        departement : updatedepartement.value
    }
    arrAdmin[updateIndex] = admin;
    clear()
    displayAdmin()
    $('#updateModel').modal('hide')
}
saveBtn.addEventListener('click' , addAdmins)
updateBtn.addEventListener('click' , ()=>{
    saveAdmin(globalIndex)
})
$(document).ready(function(){
    setTimeout(() => {
        $('.load').fadeOut(400)
    }, 1500);
})

function showPassword(input , button){
    if(input.type == "password")
    {
        input.type="text";
        button.classList.replace("fa-eye" , "fa-eye-slash");
    }
    else
    {
        input.type="password";
        button.classList.replace( "fa-eye-slash" , "fa-eye" );
        
    }
}

showPass.addEventListener('click' , ()=>{
    showPassword(passwordInput , showPass)
})
reShowPass.addEventListener('click' , ()=>{
    showPassword(rePasswordInput , reShowPass)
})