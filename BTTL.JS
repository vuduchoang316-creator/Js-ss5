// Cú pháp khai báo mảng 
const numbers = [1,2,3,4,5,6];
console.log(numbers);
 
//các thông tin cơ bản của mảng 
//1.Cách lấy thôg tin độ dài của mảng 

console.log("Độ dài của mảng : ", numbers.lenght
);
//2. Index bat2ws đầu ở vị trí 0 và kết thúc tại vị trí độ dài mảng -1;

//3. Cắch truy xuất cácphaanf tử trong mảng
console.log("phần tử đầu tiên của mảng: ",numbers[0]);

//4. Duyệt mảng 
for(let i =0 ; i<=numbers.length;i++){
    //i đại diện cho chỉ số của mảng 
    // Giá trị của phần tử 
    console.log("number: ",numbers[i]);
    
}
//các thao tác làm việc với (CRUD)
// 55. C:creat (thêm phần tử)
//5.1. Thêm phần tử vào cuối mảng 
numbers.push(7);
console.log("numbers sai khi push:" ,numbers);
//5.2 Thêm phaanf tử vào đầu mảng 
numbers.unshift(-1 , 0);
console.log("numbers sai khi unshift: ",numbers);
// 5.3 chèn phần tử vào một vị trí chỉ định
numbers.splice(1 , 0, 100);
console.log("numbersn sau khi splice :",numbers);

// 6 R: Read (duyệt mảng)

// 7 U: Update(cập nhật)
numbers[1]=200;
console.log("numbers sau khi cập nhật : ", numbers);
// 8.xóa phần tử '
//8.1 xóa phần tử ở đầu mảng
const numberDeleteStart = number.shift();

console.log("number sau khi shift:",numbers );
console.log("Phần tử vừa xóa là : " ,numberDeleteStart);
// 8.2 xóa phần tử ở vị trí cuối mảng
const numberDeleteEnd = number.pop();

console.log("number sau khi pop:",numbers );
console.log("Phần tử vừa xóa là : " ,numberDeleteEnd);

//8.3 xóa phần tử ở vị trí bất kì 
numbers.splice(1,1);
console.log("phần tử sau khi splice: ", numbers);

//9 tìm kiếm phần tử trong mảng
const resultSearch= numbers.includes(10);
console.log("resultSearch:",resultSearch);

//10 nôi mảng
const firstArray = [1,2,3,4];
const secondArray = [5,6,7,8];

const thirdArray = firstArray.concat(secondArray);

console.log("Mảng sau khi nối:" , thirdArray);

// Chuyển đổi từ chuỗi thành mảng 
const fullName = "Nguyễn Văn Nam Khánh An Tâm";
const fullNameArray = fullName.split(" ");
console.log(
    "Kết quả sau khi chuyển đổi", 
    fullNameArray[fullNameArray.length-1]
);

// Chuyển đổi từ mảng thành chuỗi 
const str = ["H", "e", "l", "l", "o"];
console.log(str.join(""));