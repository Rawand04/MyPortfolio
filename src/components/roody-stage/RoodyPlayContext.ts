import { createContext, useContext } from "react";

export const RoodyPlayContext = createContext<() => void>(() => {});
export const useRoodyPlay = () => useContext(RoodyPlayContext);