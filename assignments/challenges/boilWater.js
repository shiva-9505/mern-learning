const boilWater=callback=> {
  console.log("Boiling water...");
  setTimeout(()=> {
    console.log("Water boiled!");
    callback();
  }, 2000);
}

const addNoodles=callback=> {
  console.log("Adding noodles...");
  setTimeout(()=> {
    console.log("Noodles cooked!");
    callback();
  }, 3000);
}

const serveNoodles=()=>{
  console.log("Serving noodles");
}
boilWater(()=>{
    addNoodles(()=>{
        serveNoodles();
    });
});