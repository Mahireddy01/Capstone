// Cells starting with = + - @ are prefixed so spreadsheet programs do not run them as formulas.
export function csvCell(value) {
  let text = String(value ?? '')
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}

export const toCsv = (rows) => rows.map((row) => row.map(csvCell).join(',')).join('\r\n')
