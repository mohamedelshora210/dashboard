'use strict'

const clubName = document.getElementById("clubName");
const clubDesc = document.getElementById("clubDesc");
const selectClubAdmin = document.getElementById("clubAdmin");
const selectClubStatus = document.getElementById("clubStatus");
const imageInput = document.getElementById("imageInput");
const saveBtn = document.getElementById("saveBtn");
const tBody = document.getElementById("tBody");

const clubNameUpdate = document.getElementById("clubNameUpdate");
const clubDescUpdate = document.getElementById("clubDescUpdate");
const selectclubAdminUpdate = document.getElementById("clubAdminUpdate");
const selectclubStatusUpdate = document.getElementById("clubStatusUpdate");
const updateImageInput = document.getElementById("updateImageInput");

const updateBtn = document.getElementById("updateBtn");
let globalElement ='';
let globalIndex ='';

let arrClub=[];





/* Add function */

function addClubs(src){
    let club = {
        name : clubName.value,
        desc : clubDesc.value,
        admin : selectClubAdmin.options[selectClubAdmin.selectedIndex].text,
        status : selectClubStatus.options[selectClubStatus.selectedIndex].text,
        img : src

    }
    arrClub.push(club);
    clear()
    displayClub()
}

/*clear function */

function clear(){
    clubName.value=null;
    clubDesc.value=null;
    imageInput.value = null;
}
/* display function */
function displayClub(){
    let showClub = ``;
    arrClub.forEach((element , index)=>{
         let colorSpan = element.status == 'نشط' ? 'bg-success' : 'bg-danger';
         globalElement = element;
       showClub +=
        `
            <tr>
                <th>${index +1}</th>
                <td>${element.name}</td>
                <td>${element.admin}</td>
                <td>-</td>
                <td><span class="badge ${colorSpan}">${element.status}</span></td>
                <td><img src="${element.img}" width="80px" height="80px" class=' rounded-circle' alt=''></td>
                <td>
                    <button class="btn btn-warning ms-2" onclick='updateClub(${index})' data-bs-toggle="modal" data-bs-target="#updateModel">تعديل</button>
                    <button class="btn btn-danger"  onclick='deleteClub(${index})' >حذف</button>
                </td>
            </tr>
        `
    })
  
    tBody.innerHTML = showClub;
}
/*delete function */

function deleteClub(deleteIndex){
    arrClub.splice(deleteIndex,1);
    displayClub()
}

/* update function */
function updateClub(index){
    globalIndex = index;
    console.log(globalElement);
    clubNameUpdate.value = globalElement.name,
    clubDescUpdate.value = globalElement.desc
}

/*save function */
function saveClub(updateIndex , src){
    let club = {
        name : clubNameUpdate.value,
        desc : clubDescUpdate.value,
        admin : selectclubAdminUpdate.options[selectclubAdminUpdate.selectedIndex].text,
        status : selectclubStatusUpdate.options[selectclubStatusUpdate.selectedIndex].text,
        img : src
    }
    arrClub[updateIndex] = club;
    clear()
    displayClub()
}
saveBtn.addEventListener('click' , ()=>{
    const file = imageInput.files[0];
if(file)
{
    const reader = new FileReader();
    reader.onload = (e)=>{
        const src =e.target.result;
        addClubs(src)
    };
    reader.readAsDataURL(file);
    $('#createModel').modal('hide')
}
else
{
    alert('ادخل شعار النادي')
}

});
updateBtn.addEventListener('click' , (e)=>{
   const file = updateImageInput.files[0];
if(file)
{
    const reader = new FileReader();
    reader.onload = (e)=>{
        const src =e.target.result;
        saveClub(globalIndex , src);
    };
    reader.readAsDataURL(file);
      $('#updateModel').modal('hide')
}
else
{
    alert('ادخل شعار النادي')
}
    
})
$(document).ready(function(){
    setTimeout(() => {
        $('.load').fadeOut(400)
    }, 1500);
})