import { DedMoroz, SnowMaiden } from './Characters.jsx';
import './Companions.css';

export default function Companions() {
  return (
    <div className="companions" aria-hidden="true">
      <div className="companion companion--left">
        <DedMoroz />
      </div>
      <div className="companion companion--right">
        <SnowMaiden />
      </div>
    </div>
  );
}
