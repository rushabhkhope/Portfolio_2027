import Loader from '../components/Loader';
import { markup } from './markup';

export default function Home() {
  return (
    <>
      <div id="site" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: markup }} />
      <Loader />
    </>
  );
}
