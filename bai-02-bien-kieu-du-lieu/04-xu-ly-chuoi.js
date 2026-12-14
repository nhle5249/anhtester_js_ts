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
const pageTitle2 = 'Perfex CRM | Anh Tester Demo - Login - Dashboard';
const pageTitleArray = pageTitle2.split(' - ');

// ['Perfex CRM | Anh Tester Demo', 'Login', 'Dashboard']
console.log(pageTitleArray);

let str1 = pageTitleArray[1];
console.log(str1); // Login
let str2 = pageTitleArray[2];
console.log(str2); // Dashboard

// Compare string
console.log(str1 === 'Login'); // true
console.log(str2 === 'Dashboard'); // true

console.log(pageTitleArray[0]);  // Perfex CRM | Anh Tester Demo
console.log(pageTitleArray[1]);  // Login


let str3 = 'Showing 1 to 25 of 4,254 entries';
let str3Array = str3.split(' ');
let soLuongBanGhi = str3Array[5].replace(',', ''); // 4,254 => 4254
console.log(soLuongBanGhi); // 4254

// Convert to int
let soLuongBanGhiInt = parseInt(soLuongBanGhi);
console.log(soLuongBanGhiInt); // 4254

// parseInt vs Number


// Operator

let a = 10;
let b = 5;
let c = 3;

let tietKiem = 0;
tietKiem += 2000000;    // tietKiem = tietKiem + 2000000
console.log(tietKiem);// 2000000        
