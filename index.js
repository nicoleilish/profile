const countersEl = document.querySelectorAll(".counter");

countersEl.forEach((counterEl) => {
  counterEl.innerText = "0";

  const dataCeil = +counterEl.getAttribute("data-ceil");

  function incrementCounter() {
    let currentNum = +counterEl.innerText;
    const increment = dataCeil / 15;

    currentNum = Math.ceil(currentNum + increment);

    if (currentNum < dataCeil) {
      counterEl.innerText = currentNum;
      setTimeout(incrementCounter, 50);
    } else {
      counterEl.innerText = dataCeil;
    }
  }

  incrementCounter();
});
