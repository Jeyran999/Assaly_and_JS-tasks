//  Input ile daxil olunan ədədin rəqəmlərinin cəmini tapın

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

createInput("Rəqəmlərin cəmini tap", function(n) {
    const sum = n.toString().split("").reduce((a,b)=>a+Number(b),0);
    return "Rəqəmlərin cəmi: " + sum;
});