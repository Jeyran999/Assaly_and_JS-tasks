//  Input ile daxil olunan ədədin bölənlərinin cəmini tapın

function createInput(placeholder, computeFunc) {
    const container = document.createElement("div");
    container.style.marginBottom = "15px";

    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = placeholder;
    container.appendChild(input);

    const result = document.createElement("p");
    result.style.marginTop = "5px";
    container.appendChild(result);

    input.addEventListener("input", function() {
        const n = Number(input.value);
        if (n <= 0 || isNaN(n)) {
            result.textContent = "";
            return;
        }
        result.textContent = computeFunc(n);
    });

    document.body.appendChild(container);
}

createInput("Bölənlərin cəmini tap", function(n) {
    let sum = 0;
    for(let i=1; i<=n; i++) if(n % i === 0) sum += i;
    return "Bölənlərin cəmi: " + sum;
});