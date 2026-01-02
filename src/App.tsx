import { Routes, Route } from "react-router-dom";
import Toolbar from "./components/Toolbar/Toolbar";

import Home from "./containers/Home/Home";
import About from "./containers/About/About";
import Contacts from "./containers/Contacts/Contacts";

const App = () => {
    return (
        <>
            <Toolbar />

            <main className="container mt-4">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contacts" element={<Contacts />} />
                    <Route path="*" element={<h2>Page not found</h2>} />
                </Routes>
            </main>
        </>
    );
};

export default App;
