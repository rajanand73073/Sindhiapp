export const authorWorkbook = (workbook) => {
  workbook.creator = 'languageapp2api';
  workbook.lastModifiedBy = 'languageapp2api';
  workbook.created = new Date();
  workbook.modified = new Date();
  workbook.lastPrinted = new Date();
  workbook.properties.date1904 = true;
};

export const cellCenter: any = {
  alignment: {
    horizontal: 'center',
    vertical: 'center',
  },
};
export const mediumSquareBorder: any = {
  border: {
    top: {
      style: 'medium',
    },
    right: {
      style: 'medium',
    },
    bottom: {
      style: 'medium',
    },
    left: {
      style: 'medium',
    },
  },
};
