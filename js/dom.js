// Acceso al DOM y al canvas
export const getById = (id) => document.getElementById(id);
export const canvas = getById("c");
export const ctx = canvas.getContext("2d");
