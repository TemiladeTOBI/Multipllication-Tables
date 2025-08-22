let a_index, b_index;

for (let a_index = 1; a_index <= 12; a_index++) {
    document.getElementById('table-grid').innerHTML += `<div class="table"><h2>Table ${a_index}</h2></div>`;
    for (let b_index = 1; b_index <= 12; b_index++) {
        document.getElementsByClassName('table')[(a_index-1)].innerHTML += `<div class="content-div"><span>${a_index}</span> x <span>${b_index}</span> = <span>${a_index * b_index}</span></div>`;
        console.log(`${a_index} x ${b_index} = ${a_index * b_index}`);
    }
}