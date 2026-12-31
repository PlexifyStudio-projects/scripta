import { HomeScreen } from '@/features/phone/HomeScreen';
import { PhoneFrame } from '@/features/phone/PhoneFrame';

/** El inicio de la terapeuta, con sus visitas del día. */
export function TodayPhone() {
  return (
    <PhoneFrame label="Today’s visits on the phone">
      <HomeScreen />
    </PhoneFrame>
  );
}
