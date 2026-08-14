// import React from "react";
// import "./Card.css";

// const menuItems = [
//   {
//     name: "Rolex Submariner Date",
//     price: "$9999",
//     color: "Black, Brown",
//     Style: "Sporty + Luxury",
//     image: "/Rolex1.jpg",
//   },
//   {
//     name: "Cartier Santos",
//     price: "$19999",
//     color: "Golden",
//     Style: "Elegant + Stylish",
//     image: "/Cartier.jpg",
//   },
//   {
//     name: "Audemars Piguet Royal Oak",
//     price: "$69999",
//     color: "Black",
//     Style: "Luxury + Modern",
//     image: "/Audemars.png",
//   },
//   {
//     name: "Patek Philippe Aquanaut",
//     price: "$69999",
//     color: "Black",
//     Style: "Luxury + Modern",
//     image: "/Patek.png",
//   },
//   {
//     name: "Vacheron Constantin Overseas",
//     price: "$39996",
//     color: "Black",
//     Style: "Luxury + Modern",
//     image: "/Vacheron.jpg",
//   },
//   {
//     name: "Rolex Daytona",
//     price: "$23000",
//     color: "Black",
//     Style: "Luxury + Modern",
//     image: "/Rolex Daytona.jpg",
//   },
// ];

// const Card = () => {
//   return (
//     <div className="card-container">
//       {menuItems.map((menuItem, index) => (
//         <div className="watch-card" key={index}>

//           <div className="watch-image">
//             <img
//               src={menuItem.image}
//               alt={menuItem.name}
//             />
//           </div>

//           <div className="watch-info">

//             <h2>{menuItem.name}</h2>

//             <p className="price">
//               {menuItem.price}
//             </p>

//             <p>
//               <strong>Color:</strong> {menuItem.color}
//             </p>

//             <p>
//               <strong>Style:</strong> {menuItem.Style}
//             </p>

//             <button>
//               View Details
//             </button>

//           </div>

//         </div>
//       ))}
//     </div>
//   );
// };

// export default Card;