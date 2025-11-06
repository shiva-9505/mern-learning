const countDown=startNumber=> {
  let current = startNumber;
  let timer = setInterval(()=> {
    console.log(current);
    current--;
    if (current === 0) {
      console.log("Happy New Year!");
      clearInterval(timer);
    }
  }, 1000);
}

countDown(5);