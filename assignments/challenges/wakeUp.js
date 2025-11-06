const wakeUp=callback=>{
    setTimeout(() => {
        console.log("Woke up");
        callback();
    }, 1000);
}

const brushTeeth=callback=>{
    setTimeout(() => {
        console.log("Brushed teeth");
        callback();
    }, 2000);
}

const eatBreakfast=callback=>{
    setTimeout(() => {
        console.log("Ate breakfast");
        callback();
    }, 3000);
}

const leaveForCollege=()=> {
    setTimeout(() => {
        console.log("Left for college");
    }, 1000);
}

wakeUp(() => {
    brushTeeth(() => {
        eatBreakfast(() => {
            leaveForCollege();
        });
    });
});