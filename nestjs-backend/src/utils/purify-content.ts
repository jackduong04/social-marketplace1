// Node modules
import DOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';

const window = new JSDOM('').window;
const purify = DOMPurify(window);

export function sanitizeContent(dirty: string): string {
    return purify.sanitize(dirty);
}
