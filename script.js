const rows = 12, cols = 12;
const crossword = document.getElementById('crossword');
for (let r = 0; r < rows; r++) {
    const tr = document.createElement('tr');
    for (let c = 0; c < cols; c++) {
        const td = document.createElement('td');
        const input = document.createElement('input');
        input.maxLength = 1;
        td.appendChild(input);
        tr.appendChild(td);
    }
    crossword.appendChild(tr);
}
function checkAnswers() {
    alert('Answer checking logic can be added here!');
}
