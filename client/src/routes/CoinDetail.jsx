import { useParams } from 'react-router';
import { PagePlaceholder } from '@/components/PagePlaceholder';

export default function CoinDetail() {
  const { id } = useParams();
  return <PagePlaceholder title={`Coin: ${id}`} task="T6.2" />;
}
