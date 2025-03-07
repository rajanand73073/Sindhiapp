import * as Exceljs from 'exceljs';
import * as ExcelUtils from './exceljs';

export const xlsxReport = async (columns, sheetName, data) => {
  let worksheetName = sheetName;
  const workbook = new Exceljs.Workbook();
  const worksheet = workbook.addWorksheet(worksheetName, {});

  worksheet.columns = columns.map((column) => {
    return {
      key: column,
      width: 20,
      style: ExcelUtils.cellCenter,
    };
  });

  let header = worksheet.getRow(1);
  header.values = Object.fromEntries(columns.map((column) => [column, column]));
  header.eachCell(function (cell, colNumber) {
    cell.alignment = ExcelUtils.cellCenter.alignment;
  });

  for (let i = 0; i < data.length; i++) {
    let rowData = data[i];
    let sheetRow = worksheet.getRow(i + 2);
    sheetRow.values = Object.fromEntries(
      columns.map((column) => [column, rowData[column]]),
    );
    sheetRow.commit();
  }

  return await workbook.xlsx.writeBuffer({});
};
