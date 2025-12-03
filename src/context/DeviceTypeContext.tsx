import React, { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { useWindowSize } from "../hooks/useWindowSize";

type DeviceTypeContextType = {
  isSmallScreen: boolean;
  isMediumScreen: boolean;
  isLargeScreen: boolean;
  width: number;
  height: number;
};

const DeviceTypeContext = createContext<DeviceTypeContextType | undefined>(
  undefined
);

type DeviceTypeProviderProps = {
  children: ReactNode;
};

export const DeviceTypeProvider: React.FC<DeviceTypeProviderProps> = ({
  children,
}) => {
  const { width, height } = useWindowSize();

  const isSmallScreen = width < 600;
  const isMediumScreen = width >= 600 && width < 1024;
  const isLargeScreen = width >= 1024;

  return (
    <DeviceTypeContext.Provider
      value={{
        isSmallScreen,
        isMediumScreen,
        isLargeScreen,
        width,
        height,
      }}
    >
      {children}
    </DeviceTypeContext.Provider>
  );
};

export const useDeviceTypeContext = () => {
  const context = useContext(DeviceTypeContext);
  if (!context) {
    throw new Error(
      "useDeviceTypeContext must be used inside a DeviceTypeProvider"
    );
  }
  return context;
};
