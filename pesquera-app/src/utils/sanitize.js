export const sanitizeInput = (input) => {
  // Elimina espacios en blanco innecesarios y caracteres especiales peligrosos (<, >, etc.)
  if (!input) return "";
  const trimmed = input.trim();
  const map = {
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    "/": '&#x2F;',
  };
  const reg = /[<>"'/]/ig;
  return trimmed.replace(reg, (match) => (map[match]));
};