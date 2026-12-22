/**
 * Direccion legible de un curso, calculada de su nombre.
 *
 * Vive aqui porque la usan dos sitios que no deben separarse nunca: la ruta
 * publica que sirve cada curso y el sitemap que le dice a Google que esa ruta
 * existe. Si cada uno calculara el suyo, el dia que cambie la regla Google
 * pediria direcciones que ya no responden.
 */
export const aSlug = (nombre = '') =>
  nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
