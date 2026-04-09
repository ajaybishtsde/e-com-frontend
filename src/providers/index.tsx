import StateProvider from "./state-provider";

function Providers({ children }: { children: React.ReactNode }) {
  return <StateProvider>{children}</StateProvider>;
}
export default Providers;
