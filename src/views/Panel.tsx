import CardApp, { type CardAppProps } from '@components/CardApp';
import { cardApps } from '../utils/data/data';

 const Panel = () => {
  return (
    <section>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1.5">
        {cardApps.map((app: CardAppProps, index: number) => (
          <li key={index}>
            <CardApp {...app} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Panel;