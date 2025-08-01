import { useState } from "react";

import "./App.css";
import QRCodeGenerator from "./components/qrcodegenerator";
import GithubProfileFinder from "./components/github-profile-finder";
import SearchAutocomplete from "./components/search-autocompletewithapi";

function App() {
  return (
    <>
      <div>
        {/* <QRCodeGenerator /> */}
        {/* <GithubProfileFinder /> */}
        <SearchAutocomplete />
      </div>
    </>
  );
}

export default App;
