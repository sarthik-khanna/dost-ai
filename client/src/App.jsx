import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Writearticle from "./pages/Write-article";
import Blogtitle from "./pages/Blogtitle";
import Generateimages from "./pages/Generateimages";
import Removeback from "./pages/Removeback";
import Removeobj from "./pages/Removeobj";
import Reviewresume from "./pages/Reviewresume";
import Community from "./pages/Community";
import { Toaster } from "react-hot-toast";
const App = () => {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/ai" element={<Layout/>}>
          <Route index element={<Dashboard/>}/>
          <Route path="write-article" element={<Writearticle/>}/>
          <Route path="blogtitle" element={<Blogtitle/>}/>
          <Route path="generateimages" element={<Generateimages/>}/>
          <Route path="removeback" element={<Removeback/>}/>
          <Route path="removeobj" element={<Removeobj/>}/>
          <Route path="reviewresume" element={<Reviewresume/>}/>
          <Route path="community" element={<Community/>}/>
        </Route>
      </Routes>
    </>
  );
};

export default App;