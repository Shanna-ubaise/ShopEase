

import React from 'react';
import {
  MDBCard,
  MDBCardImage,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
} from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom';

interface CategoryCardProps {
  title: string;
  discount: string;
  image: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, discount, image }) => {
  const categorySlug = title.toLowerCase().replace(/\s+/g, '-');

  return (
    <Link to={`/category/${categorySlug}`} style={{ textDecoration: 'none' }}>
      <MDBCard style={{ width: '160px', margin: '10px' }}>
        <MDBCardImage src={image} alt={title} position="top" style={{ height: '200px', objectFit: 'cover' }} />
        <MDBCardBody className="text-white text-center" style={{ backgroundColor: '#a10050', padding: '10px' }}>
          <MDBCardTitle style={{ fontSize: '14px' }}>{title}</MDBCardTitle>
          <MDBCardText style={{ fontSize: '13px' }}>{discount}</MDBCardText>
          <small>Shop Now</small>
        </MDBCardBody>
      </MDBCard>
    </Link>
  );
};

export default CategoryCard;