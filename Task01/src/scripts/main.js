const inputPair = document.getElementById('nvInput');
const inputPosition = document.getElementById('inputDeleteOne');
const textArea = document.getElementById('nvTextArea')
const buttonAdd = document.getElementById('buttonAdd');
const buttonSortName = document.getElementById('buttonSortName');
const buttonSortValue = document.getElementById('buttonSortValue');
const buttonDeleteAll = document.getElementById('buttonDeleteAll');
const buttonDeleteOne = document.getElementById('buttonDeleteOne');
const errorPair = document.getElementById('errorSpanAddPair');
const errorPosition = document.getElementById('errorSpanDeleteOne');

// Placeholder data for testing purposes
// let items = [
//     {name: "Apple", value: "42"},
//     {name: "Banana", value: "low"},
//     {name: "Cherry", value: "19"},
//     {name: "Date", value: "high"},
//     {name: "Elderberry", value: "3"},
//     {name: "Fig", value: "medium"},
//     {name: "Grape", value: "19"},
//     {name: "Honeydew", value: "none"},
//     {name: "Kiwi", value: "-5"},
//     {name: "Lemon", value: "urgent"}
// ];

let items = [];

function resetTextArea() {
    textArea.value = '';
    for (const item of items) {
        textArea.value += `${item.name}=${item.value}\n`;
    }
}

resetTextArea();

buttonAdd.onclick = () => {
    if (inputPair.value.length === 0) {
        errorPair.innerText = 'The field is empty';
        return;
    }
    if (inputPair.value.match(/^[A-Za-z0-9 ]+=[A-Za-z0-9 ]+$/)) {
        const itemData = inputPair.value.replace(' ', '').split('=');
        inputPair.value = '';
        errorPair.innerText = '';
        items[items.length] = {name: itemData[0], value: itemData[1]};
        resetTextArea();
        return;
    }
    errorPair.innerText = 'Pair is written incorrectly (must be <name>=<value>)';
}

function buttonSortBy(key) {
    if (items.length > 1) {
        items.sort((a, b) => {
            if (typeof a[key] === 'number' || typeof b[key] === 'number')
                return +a[key] > +b[key] ?? -1;
            return a[key] > b[key] ?? -1;
        });
    }
}

buttonSortName.onclick = () => {
    buttonSortBy('name');
    resetTextArea();
}

buttonSortValue.onclick = () => {
    buttonSortBy('value');
    resetTextArea();
}

buttonDeleteAll.onclick = () => {
    textArea.value = '';
    items = [];
}

buttonDeleteOne.onclick = () => {
    if (inputPosition.value === '') {
        errorPosition.innerText = 'Input position is empty';
        return;
    }
    const position = parseInt(inputPosition.value);
    if (Number.isNaN(position)) {
        errorPosition.innerText = 'Input position is not a number';
        return;
    }
    if (position <= 0) {
        errorPosition.innerText = 'Input position can\'t be less than one';
        return;
    }
    if (position > items.length) {
        errorPosition.innerText = 'Input position can\'t be more than quantity of pairs';
        return;
    }
    errorPosition.innerText = '';
    items.splice(position - 1, 1);
    resetTextArea();
}