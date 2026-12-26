import { test, expect } from '@playwright/test';

const URL_API = 'https://restful-booker.herokuapp.com';
const headers = { Accept: 'application/json' };

const reserva = {
  firstname: 'Juan',
  lastname: 'Perez',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2027-03-01', checkout: '2027-03-05' },
  additionalneeds: 'Desayuno',
};

test('crear una reserva devuelve los datos enviados', async ({ request }) => {
  const respuesta = await request.post(`${URL_API}/booking`, { headers, data: reserva });

  expect(respuesta.status()).toBe(200);
  const cuerpo = await respuesta.json();
  expect(cuerpo.bookingid).toBeGreaterThan(0);
  expect(cuerpo.booking).toEqual(reserva);
});

test('consultar una reserva creada devuelve sus datos', async ({ request }) => {
  // 1. Precondición: crear una reserva y guardar su id
  const creada = await request.post(`${URL_API}/booking`, { headers, data: reserva });
  const { bookingid } = await creada.json();

  // 2. Consultarla por id
  const respuesta = await request.get(`${URL_API}/booking/${bookingid}`, { headers });

  // 3. Verificar
  expect(respuesta.status()).toBe(200);
  expect(await respuesta.json()).toEqual(reserva);
});

test('consultar una reserva inexistente devuelve 404', async ({ request }) => {
  const respuesta = await request.get(`${URL_API}/booking/99999999`, { headers });

  expect(respuesta.status()).toBe(404);
});