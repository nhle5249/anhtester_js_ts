// Goi dien
const maxCalls = 3;
let callCount = 0;
let isAnswered = false;

while (callCount < maxCalls && !isAnswered) {
    if(isAnswered) {
        console.log("Cuoc goi da duoc tra loi");
        break;
    }else{
        callCount++;
        console.log(`Cuoc goi thu ${callCount}: Dang goi..., khong co ai tra loi`);       
    }

}

console.log(`Ket thuc cuoc goi, dung sau ${callCount} lan goi`);