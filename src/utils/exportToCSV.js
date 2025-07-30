export const exportToCSV = (data, columns) => {
  const headers = columns.map((col) => col.label).join(',');
  const rows = data
    .map((row) => columns.map((col) => JSON.stringify(row[col.key] ?? '')).join(','))
    .join('\n');
  const csvContent = `${headers}\n${rows}`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'table_export.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
