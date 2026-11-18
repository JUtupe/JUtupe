import {StrictMode} from "react";
import {PhotoProvider} from "react-photo-view";
import App from "./App.tsx";

export const Root = () => (
  <StrictMode>
    <PhotoProvider speed={() => 200}>
      <App/>
    </PhotoProvider>
  </StrictMode>
);
