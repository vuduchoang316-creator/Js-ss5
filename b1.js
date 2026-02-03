let menu = [];
let count=0;
let string="";
let bookNumber = +prompt("Bạn muốn trả bao nhiêu cuốn sách");

    for(let i = 1 ; i <= bookNumber ; i++){
        let bookName = prompt(`mời nhập tên sách thứ ${i}:`);
        menu.push(bookName);
        count ++;
        string += bookName + " ";
    }
    console.log(`Tổng số sách là :${count}`);
    
console.log(`
    
    ${string}
    `);
l