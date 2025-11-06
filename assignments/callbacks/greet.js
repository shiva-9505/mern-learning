const greet=(name,callback)=>{
    console.log("Hello" + name+",");
    callback();
}
greet("Shiva",()=>{
    console.log("Have a nice day!");
});