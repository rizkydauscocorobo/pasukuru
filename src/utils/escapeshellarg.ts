export function escapeshellargJS(arg) {
  // Ensure the argument is a string
  arg = String(arg);

  // Add single quotes around the string and escape existing single quotes
  // by replacing them with '\'' (single quote, backslash, single quote, single quote)
  // This effectively closes the current single-quoted string, inserts a literal single quote,
  // and then opens a new single-quoted string.
  return "'" + arg.replace(/'/g, "'\\''") + "'";
}
