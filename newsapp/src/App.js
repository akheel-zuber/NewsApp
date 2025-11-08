import React, { useState } from "react";
import Navbar from "./components/Navbar.js";
import News  from "./components/News.js";
import { BrowserRouter as Router,  Routes, Route } from "react-router-dom";
import LoadingBar from 'react-top-loading-bar';


export default function App() {
  const pageSize = 21
  const apiKey = process.env.REACT_APP_NEWS_API
  const [progress, setProgress] = useState(0)
  
  
    return (
      <div>
          <Router>
          <LoadingBar
        color='#f11946' 
        height={3}
        progress={progress}
      />
          <Navbar />
          <Routes>
            <Route exact path="/" element={<News apiKey={apiKey} setProgress={setProgress} key="general"  pageSize={pageSize} country="us" category="general"/>}/>
            <Route exact path="/general" element={<News apiKey={apiKey} setProgress={setProgress} key="general" pageSize={pageSize} country="us" category="general"/>}/>
            <Route exact path="/entertainment" element={<News apiKey={apiKey} setProgress={setProgress} key="entertainment" pageSize={pageSize} country="us" category="entertainment"/>}/>
            <Route exact path="/sports" element={<News apiKey={apiKey} setProgress={setProgress} key="sports" pageSize={pageSize} country="us" category="sports"/>}/>
            <Route exact path="/health" element={<News apiKey={apiKey} setProgress={setProgress} key="health" pageSize={pageSize} country="us" category="health"/>}/>
            <Route exact path="/technology" element={<News apiKey={apiKey} setProgress={setProgress} key="technology" pageSize={pageSize} country="us" category="technology"/>}/>
            <Route exact path="/business" element={<News apiKey={apiKey} setProgress={setProgress} key="business" pageSize={pageSize} country="us" category="business"/>}/>
          </Routes>
      </Router>
        </div>
    );
  }

