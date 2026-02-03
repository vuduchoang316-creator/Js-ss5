let choice;
let books = ["Nhà Giả Kim" , "Đắc Nhân Tâm" , "Tuần làm việc 4 giờ"]
let newBook="";
let borrowBook="";

do {
    choice = +prompt(`
            --- THƯ VIỆN KHOA HỌC ---
                1. Xem danh sách
                2. Nhập sách mới
                3. Mượn sách (Xóa)
                4. Sửa tên sách
                5. Sắp xếp kệ
                0. Thoát     
        `);

        switch (choice) {
            case 1:
                console.log("Số lượng sách trong kho: ",books.length);
                console.log("Danh sách các quyển sách trong kho: ");
                for( let i = 0 ; i < books.length ; i++){
                    console.log(`${i+1}-${books[i]}`);
                    
                }
                
                break;
            case 2:
                newBook=prompt("Nhập tên sách mới:");
                books.push(newBook);

                alert("Thêm sách thành công");
                break;
            case 3:
                const bookBorrow = prompt("Nhập tên cuốn sách cần mượn");
                
                const searchIndex = books.indexOf(bookBorrow);
                if(resultSearch !==-1){
                    alert(`Đã mượn cuốn sách ${bookBorrow}`);
                    books.splice(searchIndex , 1);
                }else{
                    alert("Không có sách trong kho");
                }
                
                break;
            case 4:
                const bookNameOld= prompt("Vui lòng nhập tên sách cần cập nhật:");

                const searchBookNameOld = books.indexOf(bookNameOld);

                if(searchBookNameOld !== -1){
                    const  bookNameNew = prompt("Nhập tên sách mới:");

                    books[searchBookNameOld]= bookNameNew;

                    alert("cập nhật thành công");
                }else{

                }
                break;
            case 5:
                // sắp xếp sách theo tên
                books.sort();
                console.log("Danh sách các quyển sách sau khi sắp xếp: ");
                for( let i = 0 ; i < books.length ; i++){
                    console.log(`${i+1}.${books[i]}`);   
                }
                
                break;
            case 0:
                alert("Thoát trương trình");
                break;
        
            default:
                break;
        }
} while (choice !== 0);