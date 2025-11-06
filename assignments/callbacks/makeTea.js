const makeTea=callback=>{
  setTimeout(() => {
    console.log("Tea ready!");
    callback(); 
  }, 2000); 
}

const serveTea=callback=>{
  setTimeout(() => {
    console.log("Serving tea...");
    callback(); 
  }, 1000); 
}

const drinkTea=()=>{
  console.log("Drinking tea");
}

makeTea(()=>{
  serveTea(()=>{
    drinkTea();
  });
});