import http from 'k6/http';
import { check } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 500 },  // Subida rápida
    { duration: '1m', target: 2000 },  // Carga pesada (2000 es bastante para una sola máquina atacante)
    { duration: '3m', target: 2000 },  // Mantener el castigo
    { duration: '30s', target: 0 },    // Bajada
  ],
};

export default function () {
  const url = 'http://DNS_NAME';

  const res = http.get(url);
 
  check(res, { 'status was 200': (r) => r.status == 200 });
 
}
