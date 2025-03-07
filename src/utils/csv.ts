export const convertToCSV = (data) => {
  if (!data.length) {
    return '';
  }

  const array = [Object.keys(data[0])].concat(data);

  return array
    .map((row) => {
      return Object.values(row)
        .map((value) => {
          // Escape double quotes by doubling them
          if (typeof value === 'string') {
            value = value.replace(/"/g, '""');
          }
          // Wrap each value in double quotes
          return `"${value}"`;
        })
        .join(',');
    })
    .join('\n');
};
