// Here we are going to build a TODO applicatio using file module of Nodejs

const fs = require('fs'); //this is the file-system module for handling file 
const filePath = './tasks.json'  //this will act as our DB(file) which we will operate using FS 


const command = process.argv[2]
const argument = process.argv[3]

const loadTask = () => {
    try {
        // const Buffer = fs.readFileSync(filePath);
        // NodeJS don't get the exact content of file so it provides the Binary of the exact contnet we have
        // 2 ways to get the data 
        const data = fs.readFileSync(filePath,'utf-8') //directly convert it into utf-8 format .
        // const datais = Buffer.toString() //Stringfy the Buffer data 
        // console.log(Buffer)
        // console.log(typeof JSON.parse(data))
        // console.log(datais)
        return JSON.parse(data)
        
    } catch (error) {
        return []
    }
}

const saveTask = (tasks) => {
    const dataJSON = JSON.stringify(tasks)
    fs.writeFileSync(filePath,dataJSON)
}

const addTask = (task)=> {
    const tasks = loadTask()
    tasks.push({task})
    saveTask(tasks)
    console.log("task added successfully - " , task)
}

const listTasks = () =>{
    const data = loadTask()
    console.log(data)
    data.forEach((t , index)=>{
        console.log(`${index+1} - ${t.task}`)
    })
}

const removeTask = (argument) =>{
    let data = loadTask()
    data.splice(argument - 1, 1) // splice modifies the array in place, no need to reassign
    fs.writeFileSync(filePath, JSON.stringify(data))
    console.log("Data removed successfully ! ") 
}

if(command === "add"){ 
    addTask(argument)
}else if(command === "list"){
    listTasks()
}else if(command === "remove"){
    removeTask(parseInt(argument))
}else {
    console.log("command not found")
}


// const arr = ["Hello","hii","how","are","you"]
// const arr2 = arr.slice(2,3)
// console.log(arr2)
// console.log(arr)

// arr.splice(2,1)
// console.log(arr)