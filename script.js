let input = document.querySelector("#input");
let ibtn = document.querySelector("#ibutton");
let tasks = document.querySelector("#tasks");
let count = 0;
let cd = document.querySelector(".count");


function addtask(){
    if(input.value.trim()!==""){
        count++;
        
          
        let div = document.createElement("div");
        div.classList.add("inputd");

        let i = document.createElement("i");
          i.classList.add("fa-regular", "fa-circle","circle");
        

        let p = document.createElement("p");
        p.textContent = input.value;

        let div1 = document.createElement("div");
        div1.classList.add("btns");

        let btn1 = document.createElement("button");
        btn1.classList.add("tbtn1");

        let btn2 = document.createElement("button");
        btn2.classList.add("tbtn2");

        let i1 = document.createElement("i");
        i1.classList.add("fa-solid","fa-pen");

        let i2 = document.createElement("i");
        i2.classList.add("fa-solid","fa-trash");

        btn1.append(i1);
        btn2.append(i2);
        
        div1.append(btn1);
        div1.append(btn2);


        div.append(i);
        div.append(p);
        div.append(div1);
        
        tasks.append(div);
        cd.textContent = count;




        btn2.addEventListener("click", function () {
        count--;
        cd.textContent = count;
        div.remove();
        });

        btn1.addEventListener("click",()=>{
              p.contentEditable = true;
              p.focus();
        });


        p.addEventListener("blur", () => {
        p.contentEditable = false;
           });
        
        
        i.addEventListener("click",()=>{
              
            if(i.classList.contains("fa-regular") && i.classList.contains("fa-circle") && i.classList.contains("circle")){
                i.classList.remove("fa-regular", "fa-circle", "circle");
                i.classList.add("fa-solid", "fa-circle-check","circle");
                p.style.textDecoration = "line-through";
            }
            else{
                 i.classList.remove("fa-solid", "fa-circle-check","circle");
                 i.classList.add("fa-regular", "fa-circle","circle");
                 p.style.textDecoration = "none";
            }

        });
          
        input.value = "";

    }
}


ibtn.addEventListener("click",addtask);
