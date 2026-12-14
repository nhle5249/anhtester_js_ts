// Ba giá trị lấy từ một dòng của bảng đơn hàng: đều là chuỗi
const unitPriceText = '250.000 đ';
const quantityText = '3';
const totalText = '700.000 đ';
const discount = 50000;

// Làm sạch và đổi ra số
const unitPrice = Number(unitPriceText.replaceAll('.', '').replace('đ', '').trim());
const quantity = Number(quantityText);
const actualTotal = Number(totalText.replaceAll('.', '').replace('đ', '').trim());

// Tự tính lại rồi so với con số trên trang
const expectedTotal = unitPrice * quantity - discount;
console.log(expectedTotal);
console.log(actualTotal === expectedTotal);


// 
let retryCount = 0;
retryCount += 1;
console.log(retryCount);    

console.log(Number(0.1+ 0.2).toFixed(2)); // 0.30

console.log(2/4*5); // 2.5
