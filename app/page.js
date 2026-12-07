import { getPublishedSpots } from '../lib/notion';
import MapExplorer from './MapExplorer';

export const revalidate = 60;

export default async function HomePage() {
  const spots = await getPublishedSpots();
  return <MapExplorer spots={spots} />;
}
