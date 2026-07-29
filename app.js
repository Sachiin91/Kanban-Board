let tasksData ={}


const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const complete =document.querySelector("#complete");
const columns =[todo , progress ,complete];
let dragElement=null;


function addTask(title,desc,column){
   const  div = document.createElement("div")
   div.classList.add("task")
   div.setAttribute("draggable","true")

    div.innerHTML= `
         <h2>${title}</h2>
         <p>${desc}</p>
         <button>Delete</button>
         `   ;      
        column.appendChild(div);
       div.addEventListener("drag",(e)=>{   //drag se dragstart
        dragElement=div;



})

 const deletebtn = div.querySelector("button");
 deletebtn.addEventListener("click", () =>{
   div.remove();
   updateTaskCount();
 })

return div;
}


function updateTaskCount(){
    columns.forEach(col=>{
         const tasks=col.querySelectorAll(".task");
         const count = col.querySelector(".right");


         tasksData[col.id] = Array.from(tasks).map(t =>{
            return{
               title: t.querySelector("h2").innerText,
               desc: t.querySelector("p").innerText
            }
         })

         localStorage.setItem("tasks",JSON.stringify(tasksData));
         //local storage me save karne k liye

         count.innerText = tasks.length;
       })

}

if(localStorage.getItem("tasks")){

   const data =JSON.parse(localStorage.getItem("tasks"));
   for(const col in data){
       const column =document.querySelector(`#${col}`);
      data[col].forEach(task =>{
         addTask(task.title ,task.desc ,column)
    
      })

   }
   updateTaskCount();
}

 const tasks =document.querySelectorAll('.task');

 tasks.forEach(task =>{
    task.addEventListener('drag',(e) =>  
    {
       dragElement=task;
    });


 })

 function AddDragEventsOnColumn(column){
    column.addEventListener("dragenter",(e)=>{
        e.preventDefault();
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave",(e)=>{
        e.preventDefault();
        column.classList.remove("hover-over");
    })
    column.addEventListener("dragover",(e)=>{
        e.preventDefault();
    })

    column.addEventListener("drop",(e)=>{
        e.preventDefault();
        column.appendChild(dragElement);
        column.classList.remove("hover-over");

   
         column.appendChild(dragElement);
         column.classList.remove("hover-over");
         updateTaskCount();


    })

 }

 AddDragEventsOnColumn(todo);
 AddDragEventsOnColumn(progress);
 AddDragEventsOnColumn(complete);



 //modal k features //

 const toggleModalBtn =document.querySelector("#toggle-modal");
 const modal=document.querySelector(".modal");
 const modalBg=document.querySelector(".bg");
 const AddTaskBtn=document.querySelector("#add-new-task")


 toggleModalBtn.addEventListener("click",()=>{
    modal.classList.toggle("active")

    
 })
 modalBg.addEventListener("click",()=>{
   modal.classList.remove("active");
 });

 AddTaskBtn.addEventListener("click",()=>{
    const taskTitle= document.querySelector("#task-title-input").value
    const taskDesc =document.querySelector("#task-desc-input").value


     addTask(taskTitle ,taskDesc, todo); 
       updateTaskCount();
    modal.classList.remove("active"); 
      

    document.querySelector("#task-title-input").value= " ";
    document.querySelector("#task-desc-input").value= " ";
 })


   
 
 
