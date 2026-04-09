"use client";
import { persistor, store } from "@/src/store";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

function StateProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        {children}
      </PersistGate>
    </Provider>
  );
}

export default StateProvider;
