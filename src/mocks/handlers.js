import { graphql, http, HttpResponse } from 'msw';
import { catalog, items } from '../domain';

export const handlers = [
  http.get(catalog.endpoint, () => {
    // Los ejercicios se piden aparte al abrir la rutina.
    const summaries = items.map(({ id, title, subtitle, category, description }) => ({
      id, title, subtitle, category, description,
    }));
    return HttpResponse.json(summaries);
  }),
  graphql.query('Detalle', ({ variables }) => {
    const item = items.find(({ id }) => id === variables.id) ?? null;
    return HttpResponse.json({ data: { [catalog.field]: item } });
  }),
];
