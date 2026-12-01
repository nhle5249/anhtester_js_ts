// Chuỗi thật lấy từ thẻ <h1> của trang đăng nhập Admin CRM (\n là ký tự xuống dòng)
const rawHeading = '\n            Login        ';

console.log(rawHeading.length);  // 26
console.log(rawHeading === 'Login'); // false

const heading = rawHeading.trim();

console.log(heading); // Login
console.log(heading.length); // 5
console.log(heading === 'Login'); // true

const pageTitle = 'Perfex CRM | Anh Tester Demo - Login';

console.log(pageTitle.length);
console.log(pageTitle.toLowerCase());
console.log(pageTitle.toUpperCase());
console.log(pageTitle.includes('Login'));
console.log(pageTitle.includes('login'));
console.log(pageTitle.toLowerCase().includes('login'));
console.log(pageTitle.startsWith('Perfex CRM'));
console.log(pageTitle.endsWith('Login'));
console.log(pageTitle.replace('Login', 'Dashboard'));
console.log(pageTitle.split(' - '));
console.log(pageTitle.split(' - ')[1]);
console.log(pageTitle);

// Ghep chuoi
let firstName = 'Anh';
let lastName = 'Tester';
let fullName = firstName + ' ' + lastName;

let fullName2 = `${firstName} ${lastName}`;
console.log(fullName); // Anh Tester
console.log(fullName2); // Anh Tester

// Tach chuoi dung split() va lay phan tu trong mang ket qua
const pageTitle2 = 'Perfex CRM | Anh Tester Demo - Login';
const pageTitleArray = pageTitle2.split(' - ');

// ['Perfex CRM | Anh Tester Demo', 'Login']
console.log(pageTitleArray);
console.log(pageTitleArray[0]);  // Perfex CRM | Anh Tester Demo
console.log(pageTitleArray[1]);  // Login


let str3 = 'Showing 1 to 25 of 4,254 entries';
let str3Array = str3.split(' ');
let soLuongBanGhi = str3Array[5].replace(',', ''); // 4,254 => 4254
console.log(soLuongBanGhi); // 4254

// Convert to int
let soLuongBanGhiInt = parseInt(soLuongBanGhi);
console.log(soLuongBanGhiInt); // 4254
