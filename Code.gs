/**
 * Google Apps Script - API Backend cho Hóa đơn Tiền Phòng
 * Deploy: Extensions → Apps Script → Deploy → New deployment → Web app
 */

// Tên sheet chứa dữ liệu
const SHEET_NAME = "Tạo hóa đơn";

// Cấu trúc cột (0-based index)
const COL = {
  room: 0,      // A - Mã phòng
  tenant: 1,    // B - Tên KH
  rent: 2,      // C - Tiền thuê
  elecOld: 3,   // D - Điện số cũ
  elecNew: 4,   // E - Điện số mới
  water: 5,     // F - Nước
  vehicle: 6,   // G - Xe
  service: 7,   // H - Dịch vụ
};

/**
 * Hàm xử lý GET request - Trả về dữ liệu JSON
 */
function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      return createResponse({
        success: false,
        error: `Không tìm thấy sheet "${SHEET_NAME}"`
      });
    }

    // Lấy tất cả dữ liệu
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();

    // Bỏ qua 2 hàng đầu (tiêu đề)
    const DATA_START_ROW = 2;
    const rooms = [];

    for (let i = DATA_START_ROW; i < values.length; i++) {
      const row = values[i];
      const roomCode = String(row[COL.room]).trim();

      // Bỏ qua hàng trống hoặc không hợp lệ
      if (!roomCode || roomCode === "" || isNaN(Number(roomCode))) {
        continue;
      }

      rooms.push({
        room: roomCode,
        tenant: String(row[COL.tenant] || "").trim(),
        rent: parseNumber(row[COL.rent]),
        elecOld: parseNumber(row[COL.elecOld]),
        elecNew: parseNumber(row[COL.elecNew]),
        water: Math.abs(parseNumber(row[COL.water])),
        vehicle: Math.abs(parseNumber(row[COL.vehicle])),
        service: Math.abs(parseNumber(row[COL.service])),
      });
    }

    return createResponse({
      success: true,
      data: rooms,
      timestamp: new Date().toISOString(),
      count: rooms.length
    });

  } catch (error) {
    return createResponse({
      success: false,
      error: error.toString()
    });
  }
}

/**
 * Hàm xử lý POST request - Cập nhật dữ liệu (nếu cần)
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // Có thể thêm logic cập nhật dữ liệu vào sheet ở đây
    // Ví dụ: cập nhật số điện mới, ghi chú thanh toán, etc.

    return createResponse({
      success: true,
      message: "Cập nhật thành công"
    });

  } catch (error) {
    return createResponse({
      success: false,
      error: error.toString()
    });
  }
}

/**
 * Helper: Parse số từ cell (xử lý format tiền tệ)
 */
function parseNumber(value) {
  if (value === undefined || value === null || value === "") {
    return 0;
  }

  // Nếu đã là số
  if (typeof value === "number") {
    return value;
  }

  // Xử lý string: bỏ dấu phẩy, dấu chấm phân cách hàng nghìn
  const str = String(value).replace(/[^\d\-]/g, "");
  return str === "" || str === "-" ? 0 : Number(str);
}

/**
 * Helper: Tạo JSON response
 */
function createResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Hàm test - Chạy để kiểm tra kết quả
 */
function testGetData() {
  const result = doGet({});
  Logger.log(result.getContent());
}
