import type { CoverBlockFields } from '../apiTypes.ts';
import { Cover } from './Cover.tsx';

type AppProps = {
  cover: CoverBlockFields;
  logoUrl?: string;
};

const App = ({ cover, logoUrl }: AppProps) => (
  <div className="cover-block">
    <Cover cover={cover} logoUrl={logoUrl} />
  </div>
);

export default App;
