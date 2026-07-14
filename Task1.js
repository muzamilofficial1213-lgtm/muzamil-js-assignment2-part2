const inventory = {
    Laptop: 15,
    Mouse: 42,
    Keyboard: 28,
    Monitor: 9,
    Headphones: 33,
  };
  
  console.log("===== PRODUCT INVENTORY DASHBOARD =====\n");
  
  // Object.keys()
  const productNames = Object.keys(inventory);
  
  console.log("Available Products:");
  productNames.forEach((product) => {
    console.log(`- ${product}`);
  });
  
  // Object.values()
  const totalStock = Object.values(inventory).reduce(
    (total, stock) => total + stock,
    0
  );
  
  console.log(`\nTotal Stock Available: ${totalStock} Units\n`);
  
  // Object.entries()
  console.log("Current Inventory:");
  
  Object.entries(inventory).forEach(([product, stock]) => {
    console.log(`${product}: ${stock} units in stock`);
  });
  
  // Add new product
  inventory.Webcam = 20;
  
  console.log("\nUpdated Inventory:");
  
  Object.entries(inventory).forEach(([product, stock]) => {
    console.log(`${product}: ${stock} units in stock`);
  });