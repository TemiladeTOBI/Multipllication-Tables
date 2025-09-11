let maxValue, opName, operator, hue, range, result, opFormat;

// Detect orientation
let bgOrientation;
if (window.matchMedia("(orientation:landscape)").matches) {
    bgOrientation = './scaled[bw].png'}
else {bgOrientation = './scaled[bw-portrait.png]'};
// console.log(bgOrientation);


function clrMain() {
    document.getElementById('main').innerHTML = ``;
}

function parseFetch() {
    opFormat = JSON.parse(document.getElementById("operator-form").value)
    console.log(opFormat.operator, opFormat.name, opFormat.theme);
}

let classfetch = () => {
    let cName = document.getElementById('body').className;
    return cName;
};

function iterator() {
    // Document wipe; Value fetching
    clrMain(); parseFetch();

    maxValue = parseFloat(document.getElementById('maxValue-form').value);
    opName = opFormat.name;
    operator = opFormat.operator;
    hue = opFormat.theme;
    range = parseFloat(document.getElementById('range-form').value);


    // Computation Loop, given operator is non-default
    if (hue != 'default') {
        document.getElementById('title-span').innerText = opName;
        document.getElementById('header').style.cssText = `color: var(--${hue}-title-color);`;

        for (let value = 1; value <= maxValue; value++) {
            document.getElementById('main').innerHTML += `<div class="table">
            <h2 class="header">Table ${value}</h2>
            <div class="content">
            </div>
        </div>`

            for (let index = 1; index <= range; index++) {
                if (operator != '/') { result = (eval(value + operator + index)) }
                else { result = (eval(value + operator + index)).toFixed(2) };

                document.getElementsByClassName('content')[value - 1].innerHTML += `<div class="result-div"><span class="result">${value}</span> ${operator} <span class="result">${index}</span> = <span class="result">${result}</span></div>`
            }
        }
    }
    else {
        alert('Please select an operation');
    };


    // Document Theme Switching
    // document.getElementById('body').style.backgroundImage = `linear-gradient(var(--${hue}-background-color),var(--${hue}-background-color)), url(${bgOrientation})`;
    document.getElementsByClassName(classfetch())[0].className = `body-${hue}`;

    document.getElementById('operator-form').style.cssText = `border: 2px solid var(--${hue}-border-color);`;

    for (let i = 0; i < document.getElementsByClassName('value-input').length; i++) {
        document.getElementsByClassName('value-input')[i].style.cssText = `border: 3px solid var(--${hue}-border-color)`;
    }

    document.getElementById('generate-btn').style.cssText = `
    color: white;
    background-color: var(--${hue}-btn-background-color);`;

    for (let i = 0; i < document.getElementsByClassName('table').length; i++) {
        document.getElementsByClassName('table')[i].style.cssText = `
    background-color: var(--${hue}-table-color);
    border: 0.125rem solid var(--${hue}-border-color)`;
    }

    for (let i = 0; i < document.getElementsByClassName('header').length; i++) {
        document.getElementsByClassName('header')[i].style.cssText = `background-color: var(--${hue}-table-color);`
    }

    for (let i = 0; i < document.getElementsByClassName('result').length; i++) {
        document.getElementsByClassName('result')[i].style.cssText = `
    display: inline-block;
    padding: 0.5rem;
    margin: 0.5rem;
    background-color: var(--${hue}-result-color);`;
    }
};

hoverTransition = () => {
    document.getElementById('generate-btn').style.cssText = `
    color: var(--${hue}-titlr-color);
    background-color: var(--${hue}-border-color);`;
};

transitionRevert = () => {
    if (hue != undefined) {
        document.getElementById('generate-btn').style.cssText = `
    color: white;
    background-color: var(--${hue}-btn-background-color);`;
    }
};

hoverTrigger = () => {
    if (hue != undefined) { hoverTransition() };
};