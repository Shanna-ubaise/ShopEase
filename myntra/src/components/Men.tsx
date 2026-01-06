import { useState } from "react";
import products from "../data/products.json";
import CategoryCard from "./CategoryCard";
import { MDBContainer, MDBRow, MDBCol } from "mdb-react-ui-kit";

const Men: React.FC = () => {
  // ✅ Filter only men's products
  const menProducts = products.filter((item) => item.category === "men");

  // ✅ Generate unique categories dynamically from men's products
  const mainCategories = Array.from(new Set(menProducts.map((p) => p.category))).map((cat) => {
    const prod = menProducts.find((p) => p.category === cat);
    return {
      name: cat.replace(/-/g, " "),
      slug: cat,
      image: prod?.image || "",
    };
  });

  const [selectedCategory, setSelectedCategory] = useState(mainCategories[0]);

  // ✅ Products for selected category
  const subCategories = menProducts
    .filter((p) => p.category === selectedCategory.slug)
    .map((p) => ({
      name: p.name,
      slug: p.id.toString(),
      image: p.image,
    }));

  return (
    <MDBContainer className="py-4">
      <h2 className="text-center mb-4">Men's Categories</h2>

      {/* ✅ Main Category Selection */}
      <MDBRow className="justify-content-center mb-4">
        {mainCategories.map((cat) => (
          <MDBCol size="auto" key={cat.slug}>
            <div
              className={`p-2 cursor-pointer border ${
                selectedCategory.slug === cat.slug ? "border-primary" : ""
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              <img
                src={cat.image}
                alt={cat.name}
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <div className="text-center mt-1 fw-semibold">{cat.name}</div>
            </div>
          </MDBCol>
        ))}
      </MDBRow>

      {/* ✅ Show Men's Products */}
      <MDBRow className="justify-content-center">
        {subCategories.length === 0 ? (
          <p>No products in this category.</p>
        ) : (
          subCategories.map((sub) => (
            <MDBCol size="auto" key={sub.slug}>
              <CategoryCard
                title={sub.name}
                discount="Shop Now"
                image={sub.image}
              />
            </MDBCol>
          ))
        )}
      </MDBRow>
    </MDBContainer>
  );
};

export default Men;
