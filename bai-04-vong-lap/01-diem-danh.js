// Diem danh
// i++ nghia la tang i len 1 don vi sau moi lan lap
// i+=2 nghia la tang i len 2 don vi sau moi lan lap
// i <= 10 nghia la dieu kien de lap lai vong lap, tu 1 den 10 cho den khi bang 10 luon
// i < 10 nghia la dieu kien de lap lai vong lap, tu 1 den 10 , nhung khong bang 10, chay den 9 la dung
for (let i = 1; i <= 10; i++) {
    console.log(`Diem danh ban so ${i} `);
}

console.log("Diem danh ket thuc");

// Tim so chan
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(`So chan: ${i}`);
    }   
}

for (let i = 1; i <= 10; i++) {
    // Cho phan tu den khi xuat hien on dinh
    console.log(`So ${i} la so khong on dinh`);

    if (i === 5) {
        console.log(`So ${i} la so on dinh`);
        check = true;
        break;
    }
}
