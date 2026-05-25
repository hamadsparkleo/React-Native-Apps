import {createContext, useContext} from 'react';
import {useWindowDimensions} from 'react-native';

type ResponsiveLayoutContextType = {
  width: number;
  height: number;
  isMobile: boolean;
  isDesktop: boolean;
};

const ResponsiveLayoutContext =
  createContext<ResponsiveLayoutContextType | null>(null);

export function ResponsiveLayoutProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const {width, height} = useWindowDimensions();
  const isMobile = width < 768;
  const isDesktop = width >= 768;

  return (
    <ResponsiveLayoutContext.Provider
      value={{width, height, isMobile, isDesktop}}>
      {children}
    </ResponsiveLayoutContext.Provider>
  );
}

export function useResponsiveLayout(): ResponsiveLayoutContextType {
  const context = useContext(ResponsiveLayoutContext);
  if (!context) {
    throw new Error(
      'useResponsiveLayout must be used within a ResponsiveLayoutProvider',
    );
  }
  return context;
}
