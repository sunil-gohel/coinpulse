import { Link } from 'react-router';
import { coinPath, useMarketsReturnState } from './coin-paths';

export function CoinLink({ coin, ...props }) {
  return <Link to={coinPath(coin)} state={useMarketsReturnState()} {...props} />;
}
