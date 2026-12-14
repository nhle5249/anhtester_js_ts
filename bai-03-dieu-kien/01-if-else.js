const mau = "xanh";

if (mau === "xanh") {
  console.log("Di tiep");
} else if (mau === "do") {
  console.log("Dung lai");
} else if (mau === "vang") {
  console.log("Chay cham");
} else {
  console.log("Den hu ! Chay tu tu quan sat");
}

let diemTB = 8;
if (diemTB >= 8) {
  console.log("Hoc sinh gioi");
} else if (diemTB >= 7 && diemTB < 8) {
  console.log("Hoc sinh kha");
} else if (diemTB >= 5 && diemTB < 7) {
  console.log("Hoc sinh trung binh");
} else {
  console.log("Hoc sinh yeu");
}

const headerText = "Login";
if (headerText === "Login") {
  console.log("Trang dang nhap");
} else {
  console.log("Trang khac");
}

const alertText = "Login successfully";
if (alertText === "Login successfully") {
  console.log("Dang nhap thanh cong");
} else {
  console.log("Dang nhap that bai");
}

// expect(alertText).toEqual("Login successfully"); // Passed

let ENV = "dev";
let URL;

if (ENV === "dev") {
  URL = "https://dev.example.com";
} else if (ENV === "staging") {
  URL = "https://staging.example.com";
} else {
  URL = "https://example.com";
}

const tuoi = 20;

const loaiVe = tuoi >= 18 ? "Ve nguoi lon" : "Ve tre em";
console.log(loaiVe); // Output: Ve nguoi lon

const gioiTinh = "nam";

if (gioiTinh === "nam" && tuoi >= 18) {
  console.log("Ban di NVQS");
} else {
  console.log("Ban chua du dieu kien di NVQS");
}

let headless = true;
if (headless) {
  console.log("Chay test voi trinh duyet an danh");
}

