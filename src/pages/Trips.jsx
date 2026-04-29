import Header from '../components/Header';
import TripCard from '../components/TripCard';
import { TRIPS } from '../data/trips';

export default function Trips() {
  return (
    <div className="page">
      <Header />
      <div className="page-header">
        <h1>Upcoming Trips</h1>
        <p>Batch departures from Bangalore · All-inclusive</p>
      </div>
      <div className="trips-list">
        {TRIPS.map(t => <TripCard key={t.id} trip={t} />)}
      </div>
    </div>
  );
}
