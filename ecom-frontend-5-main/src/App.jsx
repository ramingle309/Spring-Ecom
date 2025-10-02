// // // // import "./App.css";
// // // // import React, { useState, useEffect } from "react";
// // // // import Home from "./components/Home";
// // // // import Navbar from "./components/Navbar";
// // // // import Cart from "./components/Cart";
// // // // import AddProduct from "./components/AddProduct";
// // // // import Product from "./components/Product";
// // // // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // // // import { AppProvider } from "./Context/Context";
// // // // import UpdateProduct from "./components/UpdateProduct";
// // // // import "bootstrap/dist/css/bootstrap.min.css";
// // // // import "bootstrap/dist/js/bootstrap.bundle.min.js";
// // // // import 'bootstrap/dist/css/bootstrap.min.css';
// // // // import Login from "./components/Login";


// // // // function App() {
// // // //   const [cart, setCart] = useState([]);
// // // //   const [selectedCategory, setSelectedCategory] = useState("");

// // // //   const handleCategorySelect = (category) => {
// // // //     setSelectedCategory(category);
// // // //     console.log("Selected category:", category);
// // // //   };
// // // //   const addToCart = (product) => {
// // // //     const existingProduct = cart.find((item) => item.id === product.id);
// // // //     if (existingProduct) {
// // // //       setCart(
// // // //         cart.map((item) =>
// // // //           item.id === product.id
// // // //             ? { ...item, quantity: item.quantity + 1 }
// // // //             : item
// // // //         )
// // // //       );
// // // //     } else {
// // // //       setCart([...cart, { ...product, quantity: 1 }]);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <AppProvider>
// // // //       <BrowserRouter>
// // // //         <Navbar onSelectCategory={handleCategorySelect}
// // // //          />
// // // //         <Routes>
// // // //           <Route
// // // //             path="/"
// // // //             element={
// // // //               <Home addToCart={addToCart} selectedCategory={selectedCategory}
// // // //               />
// // // //             }
// // // //           />
// // // //           <Route path="/login" element={<Login />} />
// // // //           <Route path="/add_product" element={<AddProduct />} />
// // // //           <Route path="/product" element={<Product  />} />
// // // //           <Route path="product/:id" element={<Product  />} />
// // // //           <Route path="/cart" element={<Cart />} />
// // // //           <Route path="/product/update/:id" element={<UpdateProduct />} />
// // // //         </Routes>
// // // //       </BrowserRouter>
// // // //     </AppProvider>
// // // //   );
// // // // }

// // // // export default App;


// // // import "./App.css";
// // // import React, { useState, useEffect } from "react";
// // // import Home from "./components/Home";
// // // import Navbar from "./components/Navbar";
// // // import Cart from "./components/Cart";
// // // import AddProduct from "./components/AddProduct";
// // // import Product from "./components/Product";
// // // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // // import { AppProvider } from "./Context/Context";
// // // import UpdateProduct from "./components/UpdateProduct";
// // // import Login from "./components/Login";
// // // import "bootstrap/dist/css/bootstrap.min.css";
// // // import "bootstrap/dist/js/bootstrap.bundle.min.js";

// // // function App() {
// // //   const [cart, setCart] = useState([]);
// // //   const [selectedCategory, setSelectedCategory] = useState("");
// // //   const [user, setUser] = useState(null);

// // //   useEffect(() => {
// // //     fetch("http://localhost:8080/user", {
// // //       credentials: "include", // important to send session cookie
// // //     })
// // //       .then((res) => (res.ok ? res.json() : null))
// // //       .then((data) => {
// // //         if (data) setUser(data);
// // //       })
// // //       .catch((err) => console.error(err));
// // //   }, []);

// // //   const handleCategorySelect = (category) => {
// // //     setSelectedCategory(category);
// // //   };

// // //   const addToCart = (product) => {
// // //     const existingProduct = cart.find((item) => item.id === product.id);
// // //     if (existingProduct) {
// // //       setCart(
// // //         cart.map((item) =>
// // //           item.id === product.id
// // //             ? { ...item, quantity: item.quantity + 1 }
// // //             : item
// // //         )
// // //       );
// // //     } else {
// // //       setCart([...cart, { ...product, quantity: 1 }]);
// // //     }
// // //   };

// // //   return (
// // //     <AppProvider>
// // //       <BrowserRouter>
// // //         <Navbar onSelectCategory={handleCategorySelect} user={user} />
// // //         <Routes>
// // //           <Route path="/login" element={<Login />} />
// // //           <Route
// // //             path="/"
// // //             element={
// // //               <Home addToCart={addToCart} selectedCategory={selectedCategory} />
// // //             }
// // //           />
// // //           <Route path="/add_product" element={<AddProduct />} />
// // //           <Route path="/product" element={<Product />} />
// // //           <Route path="product/:id" element={<Product />} />
// // //           <Route path="/cart" element={<Cart />} />
// // //           <Route path="/product/update/:id" element={<UpdateProduct />} />
// // //         </Routes>
// // //       </BrowserRouter>
// // //     </AppProvider>
// // //   );
// // // }

// // // export default App;


// // import "./App.css";
// // import React, { useState, useEffect } from "react";
// // import Home from "./components/Home";
// // import Navbar from "./components/Navbar";
// // import Cart from "./components/Cart";
// // import AddProduct from "./components/AddProduct";
// // import Product from "./components/Product";
// // import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
// // import { AppProvider } from "./Context/Context";
// // import UpdateProduct from "./components/UpdateProduct";
// // import Login from "./components/Login";
// // import "bootstrap/dist/css/bootstrap.min.css";
// // import "bootstrap/dist/js/bootstrap.bundle.min.js";

// // function AppWrapper() {
// //   return (
// //     <AppProvider>
// //       <BrowserRouter>
// //         <App />
// //       </BrowserRouter>
// //     </AppProvider>
// //   );
// // }

// // function App() {
// //   const [user, setUser] = useState(null);
// //   const [loadingUser, setLoadingUser] = useState(true);
// //   const location = useLocation();

// //   // fetch authenticated user
// //   useEffect(() => {
// //     fetch("http://localhost:8080/user", { credentials: "include" })
// //       .then((res) => (res.ok ? res.json() : null))
// //       .then((data) => {
// //         setUser(data);
// //         setLoadingUser(false);
// //       })
// //       .catch(() => setLoadingUser(false));
// //   }, []);

// //   if (loadingUser) return <div>Loading...</div>;

// //   // hide navbar on login page
// //   const hideNavbarRoutes = ["/login"];

// //   return (
// //     <>
// //       {!hideNavbarRoutes.includes(location.pathname) && <Navbar user={user} />}

// //       <Routes>
// //         <Route path="/login" element={<Login />} />
// //         {/* if logged in → show Home, else redirect to login */}
// //         <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
// //         <Route path="/add_product" element={<AddProduct />} />
// //         <Route path="/product" element={<Product />} />
// //         <Route path="product/:id" element={<Product />} />
// //         <Route path="/cart" element={<Cart />} />
// //         <Route path="/product/update/:id" element={<UpdateProduct />} />
// //       </Routes>
// //     </>
// //   );
// // }

// // export default AppWrapper;


// // App.jsx
// import "./App.css";
// import React, { useState, useEffect } from "react";
// import Home from "./components/Home";
// import Navbar from "./components/Navbar";
// import Login from "./components/Login";
// import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

// function AppWrapper() {
//   return (
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   );
// }

// function App() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const location = useLocation();

//   useEffect(() => {
//     fetch("http://localhost:8080/user", { credentials: "include" })
//       .then((res) => (res.ok ? res.json() : null))
//       .then((data) => {
//         setUser(data);
//         setLoading(false);
//       })
//       .catch(() => setLoading(false));
//   }, []);

//   if (loading) return <div>Loading...</div>;

//   const hideNavbarRoutes = ["/login"];

//   return (
//     <>
//       {!hideNavbarRoutes.includes(location.pathname) && <Navbar user={user} />}
//       <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
//       </Routes>
//     </>
//   );
// }

// export default AppWrapper;


// App.jsx
import "./App.css";
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AppProvider } from "./Context/Context";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AddProduct from "./components/AddProduct";
import Product from "./components/Product";
import UpdateProduct from "./components/UpdateProduct";
import Cart from "./components/Cart";
import Login from "./components/Login";

function AppWrapper() {
  return (
    <AppProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AppProvider>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // fetch authenticated user
  useEffect(() => {
    fetch("http://localhost:8080/user", { credentials: "include" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setUser(data))
      .finally(() => setLoading(false));
  }, []);

  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id);
    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  if (loading) return <div>Loading...</div>;

  const hideNavbarRoutes = ["/login"];

  return (
    <>
      {!hideNavbarRoutes.includes(location.pathname) && (
        <Navbar onSelectCategory={handleCategorySelect} user={user} cart={cart} />
      )}

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={user ? (
            <Home
              addToCart={addToCart}
              selectedCategory={selectedCategory}
            />
          ) : (
            <Navigate to="/login" />
          )}
        />
        <Route path="/add_product" element={user ? <AddProduct /> : <Navigate to="/login" />} />
        <Route path="/product" element={user ? <Product /> : <Navigate to="/login" />} />
        <Route path="/product/:id" element={user ? <Product /> : <Navigate to="/login" />} />
        <Route path="/cart" element={user ? <Cart cart={cart} /> : <Navigate to="/login" />} />
        <Route path="/product/update/:id" element={user ? <UpdateProduct /> : <Navigate to="/login" />} />
      </Routes>
    </>
  );
}

export default AppWrapper;
