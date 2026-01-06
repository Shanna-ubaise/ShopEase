
// import CategoryCard from './CategoryCard';
// import { MDBContainer, MDBRow, MDBCol } from 'mdb-react-ui-kit';

// import ethnic from '../assets/ethnic.jpeg';
// import casual from '../assets/casual.jpeg';
// import sportswear from '../assets/sports.jpg';
// import men from '../assets/mens_active.jpeg';
// import women from '../assets/womens_active.jpg';   
// import westernwear from '../assets/western.jpg';      
// import kidswear from '../assets/kids.jpeg';
// import mensFootwear from '../assets/men_shoe.jpeg'; 
// import womensFootwear from '../assets/women_heal.jpeg';
// import jwellery from '../assets/jwellery.jpeg';
// import homeDecor from '../assets/decor.webp';
// import watches from '../assets/watches.jpeg';


// const categoriesRow1 = [
//   { title: 'Westernwear', discount: '30-70% OFF', image: westernwear },
//   { title: 'Ethnic Wear', discount: '50-80% OFF', image: ethnic },
//   { title: 'WFH Casual Wear', discount: '40-80% OFF', image: casual },
//   { title: 'Sportswear', discount: '40-80% OFF', image: sportswear },
//   { title: "Men's Activewear", discount: '40-80% OFF', image: men },
//    { title: "Women's Activewear", discount: '40-80% OFF', image: women },
// ];

// const categoriesRow2 = [
//   { title: "Men's Footwear", discount: '30-70% OFF', image: mensFootwear },
//   { title: "Women's Footwear", discount: '30-70% OFF', image: womensFootwear },
//   { title: 'Kids Wear', discount: '20-60% OFF', image: kidswear },
//   { title: 'Jewelry', discount: '25-60% OFF', image: jwellery },
//   { title: 'Home Decor', discount: '15-55% OFF', image: homeDecor },
//   { title: 'Watches', discount: '20-50% OFF', image: watches },
// ];

// const CategorySpecials: React.FC = () => {
//   return (
//     <MDBContainer className="py-4">
//       <h2 className="text-center text-warning mb-4">CATEGORY SPECIALS</h2>
      
//       <MDBRow className="justify-content-center mb-4">
//         {categoriesRow1.map((cat, index) => (
//           <MDBCol size="auto" key={index}>
//             <CategoryCard {...cat} />
//           </MDBCol>
//         ))}
//       </MDBRow>
     
//       <MDBRow className="justify-content-center">
//         {categoriesRow2.map((cat, index) => (
//           <MDBCol size="auto" key={index}>
//             <CategoryCard {...cat} />
//           </MDBCol>
//         ))}
//       </MDBRow>
//     </MDBContainer>
//   );
// };

// export default CategorySpecials;

// import CategoryCard from './CategoryCard';
// import { MDBContainer, MDBRow, MDBCol } from 'mdb-react-ui-kit';

// import ethnic from '../assets/ethnic.jpeg';
// import casual from '../assets/casual.jpeg';
// import sportswear from '../assets/sports.jpg';
// import men from '../assets/mens_active.jpeg';
// import women from '../assets/womens_active.jpg';
// import westernwear from '../assets/western.jpg';
// import kidswear from '../assets/kids.jpeg';
// import mensFootwear from '../assets/men_shoe.jpeg';
// import womensFootwear from '../assets/women_heal.jpeg';
// import jwellery from '../assets/jwellery.jpeg';
// import homeDecor from '../assets/decor.webp';
// import watches from '../assets/watches.jpeg';

// const categoriesRow1 = [
//   { title: 'Westernwear', discount: '30-70% OFF', image: westernwear },
//   { title: 'Ethnic Wear', discount: '50-80% OFF', image: ethnic },
//   { title: 'WFH Casual Wear', discount: '40-80% OFF', image: casual },
//   { title: 'Sportswear', discount: '40-80% OFF', image: sportswear },
//   { title: "Men's Activewear", discount: '40-80% OFF', image: men },
//   { title: "Women's Activewear", discount: '40-80% OFF', image: women },
// ];

// const categoriesRow2 = [
//   { title: "Men's Footwear", discount: '30-70% OFF', image: mensFootwear },
//   { title: "Women's Footwear", discount: '30-70% OFF', image: womensFootwear },
//   { title: 'Kids Wear', discount: '20-60% OFF', image: kidswear },
//   { title: 'Jewelry', discount: '25-60% OFF', image: jwellery },
//   { title: 'Home Decor', discount: '15-55% OFF', image: homeDecor },
//   { title: 'Watches', discount: '20-50% OFF', image: watches },
// ];

// const CategorySpecials: React.FC = () => {
//   return (
//     <MDBContainer className="py-4">
//       <h2 className="text-center text-warning mb-4">CATEGORY SPECIALS</h2>
             
//       <MDBRow className="justify-content-center mb-4">
//         {categoriesRow1.map((cat, index) => (
//           <MDBCol size="auto" key={index}>
//             <CategoryCard {...cat} />
//           </MDBCol>
//         ))}
//       </MDBRow>
            
//       <MDBRow className="justify-content-center">
//         {categoriesRow2.map((cat, index) => (
//           <MDBCol size="auto" key={index}>
//             <CategoryCard {...cat} />
//           </MDBCol>
//         ))}
//       </MDBRow>
//     </MDBContainer>
//   );
// };

// export default CategorySpecials;

import CategoryCard from './CategoryCard';
import { MDBContainer, MDBRow, MDBCol } from 'mdb-react-ui-kit';

import ethnic from '../assets/ethnic.jpeg';
import casual from '../assets/casual.jpeg';
import sportswear from '../assets/sports.jpg';
import men from '../assets/mens_active.jpeg';
import women from '../assets/womens_active.jpg';
import westernwear from '../assets/western.jpg';
import kidswear from '../assets/kids.jpeg';
import mensFootwear from '../assets/men_shoe.jpeg';
import womensFootwear from '../assets/women_heal.jpeg';
import jwellery from '../assets/jwellery.jpeg';
import homeDecor from '../assets/decor.webp';
import watches from '../assets/watches.jpeg';

const categoriesRow1 = [
  { title: 'Westernwear', discount: '30-70% OFF', image: westernwear },
  { title: 'Ethnic Wear', discount: '50-80% OFF', image: ethnic },
  { title: 'WFH Casual Wear', discount: '40-80% OFF', image: casual },
  { title: 'Sportswear', discount: '40-80% OFF', image: sportswear },
  { title: "Men's Activewear", discount: '40-80% OFF', image: men },
  { title: "Women's Activewear", discount: '40-80% OFF', image: women },
];

const categoriesRow2 = [
  { title: "Men's Footwear", discount: '30-70% OFF', image: mensFootwear },
  { title: "Women's Footwear", discount: '30-70% OFF', image: womensFootwear },
  { title: 'Kids Wear', discount: '20-60% OFF', image: kidswear },
  { title: 'Jewelry', discount: '25-60% OFF', image: jwellery },
  { title: 'Home Decor', discount: '15-55% OFF', image: homeDecor },
  { title: 'Watches', discount: '20-50% OFF', image: watches },
];

const CategorySpecials: React.FC = () => {
  return (
    <MDBContainer className="py-4">
      <h2 className="text-center text-warning mb-4">CATEGORY SPECIALS</h2>
             
      <MDBRow className="justify-content-center mb-4">
        {categoriesRow1.map((cat, index) => (
          <MDBCol size="auto" key={index}>
            <CategoryCard {...cat} />
          </MDBCol>
        ))}
      </MDBRow>
            
      <MDBRow className="justify-content-center">
        {categoriesRow2.map((cat, index) => (
          <MDBCol size="auto" key={index}>
            <CategoryCard {...cat} />
          </MDBCol>
        ))}
      </MDBRow>
    </MDBContainer>
  );
};

export default CategorySpecials;