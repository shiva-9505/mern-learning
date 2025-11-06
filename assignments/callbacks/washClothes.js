const washClothes=callback=>{
    console.log("Washing cloths...");
    setTimeout(() => {
        console.log("Done Washing!");
        callback();
    }, 3000);
}
const dryClothes=()=>{
    console.log("Drying clothes...");
}
washClothes(dryClothes);