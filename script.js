const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const modal = document.querySelector(".modal");
const modalbg = document.querySelector(".modal .bg");
const togglemodalbutton = document.querySelector("#toggle-modal")
const tasks = document.querySelectorAll(".task");
let dragElement  =null;
const addtaskbutton = document.querySelector("#add-new-task")
let taskdata = null;



tasks.forEach(tasks=>{
   tasks.addEventListener("drag",function(e){
  dragElement = tasks;
   })
})


function allowdrag(cols){
  cols.addEventListener("dragenter",function(){
    this.classList.add("hover-over");
  })
  cols.addEventListener("dragleave",function(){
    this.classList.remove("hover-over");
  })
  cols.addEventListener("dragover",function(e){
    e.preventDefault();
})
  cols.addEventListener("drop",function(e){
    this.classList.remove("hover-over");
     this.appendChild(dragElement);


     [todo,progress,done].forEach(col=>{
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right")
        
    //    taskdata[cols.id] = taskdata.map(t=>)
        count.innerHTML = tasks.length;
     })
})
}
allowdrag(todo);
allowdrag(progress);
allowdrag(done);

togglemodalbutton.addEventListener("click",function(){
     modal.classList.add("active");
})
modalbg.addEventListener("click",function(){
    modal.classList.remove("active");
})


addtaskbutton.addEventListener("click",function(){
    const taskTitle = document.querySelector("#task-title-input").value
    const taskdesc = document.querySelector("#task-desc-input").value
     const div  = document.createElement("div");
     div.classList.add("task")
     div.setAttribute("draggable", "true")
     div.innerHTML = `  <h2>${taskTitle}</h2>
                   <p>${taskdesc}</p>
                   <button>Delete</button>`

                   todo.appendChild(div);
                   

                   div.addEventListener("drag",function(){
                    dragElement =div;
                    
                   })
                   modal.classList.remove("active")
})