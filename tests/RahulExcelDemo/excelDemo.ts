import ExcelJS from "exceljs";

console.log("Line 1");

async function testExcel() {
    console.log("Line 2");

    const workbook = new ExcelJS.Workbook();

    console.log("Line 3");

    const sheet = workbook.addWorksheet("Sheet1");

    console.log("Line 4");

    sheet.getCell("A1").value = "Playwright";

    console.log("Line 5");

    await workbook.xlsx.writeFile("Test.xlsx");

    console.log("Line 6");
}

testExcel()
    .then(() => console.log("Done"))
    .catch(err => console.error("ERROR:", err));