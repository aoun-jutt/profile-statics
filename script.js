const countersEl = document.querySelectorAll(".counter");

countersEl.forEach((counterEl) => {
    counterEl.innerText = "0";

    function updateCounter() {
        const target = +counterEl.getAttribute("data-ciel");
        const current = +counterEl.innerText;

        const increment = target / 200;

        if (current < target) {
            counterEl.innerText = `${Math.ceil(current + increment)}`;
            setTimeout(updateCounter, 10);
        } else {
            counterEl.innerText = target;
        }
    }

    updateCounter();
});