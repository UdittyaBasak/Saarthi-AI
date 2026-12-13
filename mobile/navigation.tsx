import { createContext, useContext } from 'react';

export type SaarthiRoute = 'Home' | 'Learn' | 'MyLearning' | 'Assistant' | 'Reminders';
export const NavigationContext = createContext<{ route: SaarthiRoute; navigate: (route: SaarthiRoute) => void }>({
  route: 'Home',
  navigate: () => undefined,
});
export const useSaarthiNavigation = () => useContext(NavigationContext);
