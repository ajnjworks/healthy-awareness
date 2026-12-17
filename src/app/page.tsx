import HomeClient from './HomeClient';
import {
  formatFoodForDailyPick,
  getInitialTrendingFoods,
} from '../utils/dynamicHomeData';

export default function Home() {
  const initialDailyPick = formatFoodForDailyPick('almonds');
  const initialTrendingFoods = getInitialTrendingFoods(initialDailyPick.id);

  return (
    <HomeClient
      initialDailyPick={initialDailyPick}
      initialTrendingFoods={initialTrendingFoods}
    />
  );
}
