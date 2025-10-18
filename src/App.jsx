import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Profile from "./pages/posts/Profile";
import CreatePost from "./pages/posts/CreatePost";

const App = ()=>{
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/profile" element={<Profile />}/>
                <Route path="/create/post" element={<CreatePost />}/>
                
            </Routes>
        </BrowserRouter>
    )
}

export default App;