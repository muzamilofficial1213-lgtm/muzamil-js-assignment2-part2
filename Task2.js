const filters = {
    category: "electronics",
    maxPrice: "500",
    brand: "Samsung",
  };
 
  // Build query string
  const params = new URLSearchParams(filters);
  
  const url = `https://shop.com/products?${params.toString()}`;
  
  console.log("Generated URL:");
  console.log(url);
  
  // Parse query string
  console.log("\nFilters:");
  
  const parsedParams = new URLSearchParams(params);
  
  for (const [key, value] of parsedParams.entries()) {
    console.log(`${key}: ${value}`);
  }
  
  // Check maxPrice
  if (parsedParams.has("maxPrice")) {
    console.log(
      `\nPrice filter is active: PKR ${parsedParams.get("maxPrice")}`
    );
  }