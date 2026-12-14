const hangThanhVien = 'vàng';
const giaGoc = 500000;
let phanTramGiam;

switch (hangThanhVien) {
  case 'kim cương':
    phanTramGiam = 20;
    break;
  case 'vàng':
    phanTramGiam = 10;
    break;
  case 'bạc':
    phanTramGiam = 5;
    break;
  default:
    phanTramGiam = 0;
}

const phaiTra = giaGoc * (100 - phanTramGiam) / 100;
console.log(`Hạng ${hangThanhVien}: giảm ${phanTramGiam}%, phải trả ${phaiTra}`);


// Không đặt ENV thì chạy trên CRM demo (prod)
const env = (process.env.ENV ?? 'prod').trim().toLowerCase();
const loginPath = '/admin/authentication';
let baseUrl;

switch (env) {
  case 'dev':
    baseUrl = 'https://dev.crm.example.com';
    break;
  case 'staging':
    baseUrl = 'https://staging.crm.example.com';
    break;
  case 'prod':
    baseUrl = 'https://crm.anhtester.com';
    break;
  default:
    console.log(`ENV="${env}" không hợp lệ. Chỉ nhận: dev | staging | prod`);
}

if (baseUrl) {
  console.log(`[${env}] Mở trang: ${baseUrl}${loginPath}`);
} else {
  console.log('DỪNG: không xác định được môi trường test');
}