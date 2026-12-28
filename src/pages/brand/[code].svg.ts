import type { APIRoute } from 'astro';
import qrcode from 'qrcode-generator';
import { appHref } from '../../config/site';

export function getStaticPaths() {
  return appHref ? [{ params: { code: 'app-qr' }, props: { href: appHref } }] : [];
}

export const GET: APIRoute = ({ props }) => {
  const qr = qrcode(0, 'M');
  qr.addData(props.href);
  qr.make();
  // Four quiet modules on each side.
  const svg = qr.createSvgTag({ cellSize: 1, margin: 4, scalable: true });
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
