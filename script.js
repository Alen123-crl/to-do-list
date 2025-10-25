function add(){
    let item=document.getElementById("todoData").value
    console.log(item)

    li=document.createElement('li') //create a new element..it creates li tags 
    

    li.innerHTML=`
            <div width="300px" style="display:flex ;justify-content:space-evenly;">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi1FCoIe5auRDOxQfEHzUxUcOHhCp8Jh9VQv6PPCpN7w&s&ec=73068120" width="20px" >
                ${item}
                <i  onclick="editfun(this)" class="fa-solid fa-pen"></i> 
                <i  onclick="deletefun(this)" class="fa-solid fa-trash" ></i>
            </div>`

    document.getElementById('todoList').appendChild(li)
}

function editfun(emt){
    console.log(emt);
    console.log(emt.parentNode);

    let ls= emt.parentNode;
    //console.log(ls.textContent);
    
    let oldTxt=ls.textContent;
    let newTxt=prompt("Enter value",oldTxt)  //coma is used to get the oldTxt inside the inputbox of prompt
    //console.log(newTxt);

    if(newTxt){
        //console.log(ls.childNodes);
        console.log(ls.childNodes[2]);
        ls.childNodes[2].textContent= newTxt
    }
    else{
        ls.childNodes[2].textContent= oldTxt
    }
}

function deletefun(emt){
    let ls= emt.parentNode;
    ls.remove();
}