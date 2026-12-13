import { ApolloClient, HttpLink, InMemoryCache, gql } from '@apollo/client';
import { catalog } from './domain';

const detailQuery = gql`
  query Detalle($id: ID!) {
    ${catalog.field}(id: $id) {
      id
      title
      subtitle
      category
      description
      schedule { calories exercises { name sets reps rest } }
    }
  }
`;

export function createClient() {
  return new ApolloClient({
    link: new HttpLink({ uri: new URL('/graphql', window.location.origin).href }),
    cache: new InMemoryCache(),
  });
}

export { detailQuery };

export async function loadCatalog(signal) {
  const response = await fetch(new URL(catalog.endpoint, window.location.origin), { signal });
  if (!response.ok) throw new Error('No se pudo cargar el listado.');
  return response.json();
}
