// One quoted CSV cell. Text starting like a formula gets a leading quote mark, so Excel and Google Sheets
// never run something a visitor typed into a form.
export const csvCell = (value) => {
  const text = String(value ?? '').replace(/[\r\n]+/g, ' ');
  const isFormula = /^\s*[=+\-@\t]/.test(text) && !/^[+-]?[\d\s-]+$/.test(text); // phone numbers are fine
  return `"${(isFormula ? `'${text}` : text).replace(/"/g, '""')}"`;
};
