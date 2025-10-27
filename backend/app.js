const express = require("express");
const path = require("path");
const { open } = require("sqlite");
const sqlite3 = require("sqlite3");
const cors = require("cors");
const cloudinary = require("cloudinary").v2;
const gsmarena = require('gsmarena-api');
const { Database } = require("sqlite3").verbose();
const http = require('http');
const fs = require('fs');

// Configure Cloudinary with your credentials
cloudinary.config({
  cloud_name: 'dgcfly5zo',
  api_key: '176928181688396',
  api_secret: 'K5nDfwF7QFPLbhKxs8XqUwNgYAk'
});

const app = express();
const dbPath = path.join(__dirname, "mydatabase2.db");
let db = null;

const initializeDBAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    // Your other initialization code here...

    const DOMAIN = 'localhost'; // Replace
    const HOST = '0.0.0.0'; // Replace with your desired host
    const PORT = process.env.PORT || 3002;

    const httpsOptions = {
      key: fs.readFileSync(path.join(__dirname, 'ssl/private.key')),
      cert: fs.readFileSync(path.join(__dirname, 'ssl/certificate.crt')),
    };

    // const server = https.createServer(httpsOptions, app);
    const server = http.createServer(app);

    
    // Serve static files from the 'public' directory
    app.use(express.static(path.join(__dirname, 'public')));

    server.listen(PORT, '0.0.0.0', () => {
      console.log(`Server Running in Docker at http://localhost:${PORT}/`);
    });
    
    

  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

initializeDBAndServer();

app.use(cors());

// Define your routes and other middleware here...


// Define your routes and other middleware here...


// ... Previous code ...



app.get("/mobiles", async (req, res) => {
  try {
    const tableName = "mobiles";
    const getDataQuery = `
        SELECT
          name,
          image_public_id,
          description,
          new_id,
          price,
          brand,
          currys_price,
          amazon_link,
          currys_link
        FROM
          ${tableName};
      `;

    const data = await db.all(getDataQuery);

    const transformedData = data.map((item) => ({
      name: item.name,
      img: cloudinary.url(item.image_public_id),
      description: item.description,
      new_id: item.new_id,
      price: item.price,
      brand: item.brand,
      currys_price: item.currys_price,
      amazon_link: item.amazon_link,
      currys_link: item.currys_link
    }));

    res.json(transformedData);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/mobiles/:brand", async (req, res) => {
  try {
    const { brand } = req.params;

    // Ensure that the brand name corresponds to an existing table
    const validBrands = ['apple', 'samsung', 'xiaomi', 'oneplus','google', 'motorola' /* add other valid brand names */];
    if (!validBrands.includes(brand.toLowerCase())) {
      return res.status(400).json({ error: "Invalid brand" });
    }

    const getDataByBrandQuery = `
      SELECT
        name,
        image_public_id,
        description,
        new_id,
        price
      FROM
        ${brand.toLowerCase()}  -- assuming the table names match the brand names
      ORDER BY
        brand;
    `;

    const data = await db.all(getDataByBrandQuery);

    const transformedData = data.map((item) => ({
      name: item.name,
      img: cloudinary.url(item.image_public_id),
      description: item.description,
      new_id: item.new_id,
      price: item.price,
      brand: brand.toLowerCase(),
    }));

    res.json(transformedData);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});





app.get("/apple", async (req, res) => {
  try {
    const tableName = "apple";
    const getDataQuery = `
        SELECT
          name,
          image_public_id,
          description,
          new_id,
          price
        FROM
          ${tableName};
      `;

    const data = await db.all(getDataQuery);

    const transformedData = data.map((item) => ({
      name: item.name,
      img: cloudinary.url(item.image_public_id),
      description: item.description,
      new_id: item.new_id,
      price: item.price,
    }));

    res.json(transformedData);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});





app.get("/samsung", async (req, res) => {
  try {
    const tableName = "samsung";
    const getDataQuery = `
        SELECT
          name,
          image_public_id,
          description,
          new_id,
          price
        FROM
          ${tableName};
      `;

    const data = await db.all(getDataQuery);

    const transformedData = data.map((item) => ({
      name: item.name,
      img: cloudinary.url(item.image_public_id),
      description: item.description,
      new_id: item.new_id,
      price: item.price,
    }));

    res.json(transformedData);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


app.get("/xiaomi", async (req, res) => {
  try {
    const tableName = "xiaomi";
    const getDataQuery = `
        SELECT
          name,
          image_public_id,
          description,
          new_id,
          price
        FROM
          ${tableName};
      `;

    const data = await db.all(getDataQuery);

    const transformedData = data.map((item) => ({
      name: item.name,
      img: cloudinary.url(item.image_public_id),
      description: item.description,
      new_id: item.new_id,
      price: item.price,
    }));

    res.json(transformedData);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/oneplus", async (req, res) => {
  try {
    const tableName = "oneplus";
    const getDataQuery = `
        SELECT
          name,
          image_public_id,
          description,
          new_id,
          price
        FROM
          ${tableName};
      `;

    const data = await db.all(getDataQuery);

    const transformedData = data.map((item) => ({
      name: item.name,
      img: cloudinary.url(item.image_public_id),
      description: item.description,
      new_id: item.new_id,
      price: item.price,
    }));

    res.json(transformedData);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/google", async (req, res) => {
  try {
    const tableName = "google";
    const getDataQuery = `
        SELECT
          name,
          image_public_id,
          description,
          new_id,
          price
        FROM
          ${tableName};
      `;


    const data = await db.all(getDataQuery);

    const transformedData = data.map((item) => ({
      name: item.name,
      img: cloudinary.url(item.image_public_id),
      description: item.description,
      new_id: item.new_id,
      price: item.price,
    }));

    res.json(transformedData);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/motorola", async (req, res) => {
  try {
    const tableName = "motorola";
    const getDataQuery = `
        SELECT
          name,
          image_public_id,
          description,
          new_id,
          price
        FROM
          ${tableName};
      `;

    const data = await db.all(getDataQuery);

    const transformedData = data.map((item) => ({
      name: item.name,
      img: cloudinary.url(item.image_public_id),
      description: item.description,
      new_id: item.new_id,
      price: item.price,
    }));

    res.json(transformedData);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// app.get("/mobiles", async (req, res) => {
//   try {
//     const tableName = "motorola";
//     const getDataQuery = `
//         SELECT
//           name,
//           image_public_id,
//           description,
//           new_id,
//           price
//         FROM
//           ${tableName};
//       `;

//     const data = await db.all(getDataQuery);

//     const transformedData = data.map((item) => ({
//       name: item.name,
//       img: cloudinary.url(item.image_public_id),
//       description: item.description,
//       new_id: item.new_id,
//       price: item.price,
//     }));

//     res.json(transformedData);
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });


// app.listen(3002, () => {
//   console.log("Server Running at https://localhost:3002/");
// });


// app.get("/products", async (req, res) => {
//   try {
//     const getMobilesQuery = `
//       SELECT
//         *
//       FROM
//         mobiles;
//     `;
//     const mobiles = await db.all(getMobilesQuery);
//     res.json(mobiles);
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });


// app.get("/products", async (req, res) => {
//   try {
//     // Fetch deals from GSM Arena
//     const deals = await gsmarena.deals.getDeals();
//     res.json(deals);
//   } catch (error) {
//     console.error('Error:', error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });

// app.get("/mobiles", async (req, res) => {
//   try {
//     // Fetch deals from GSM Arena
//     const devices = await gsmarena.catalog.getBrand('google-phones-107');
//     res.json(devices);
//   } catch (error) {
//     console.error('Error:', error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });

// app.get("/brands", async (req, res) => {
//   try {
//     // Fetch deals from GSM Arena
//     const one = await gsmarena.catalog.getBrands();
//     res.json(one);
//   } catch (error) {
//     console.error('Error:', error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });


// app.get("/products/:productId", async (req, res) => {
//   try {
//     const { productId } = req.params; // Extract the productId from the request parameters.
//     console.log(productId)
//     const device = await gsmarena.catalog.getDevice(productId);
//     console.log(device);
//     res.json(device);
//   } catch (error) {
//     console.error('Error:', error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });


function getNameFromProductId(productId) {
  // e.g. apple_iphone_15_plus-12558 -> Apple iPhone 15 Plus
  const parts = productId.split('-');
  const model = parts[0].replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  return model;
}

app.get("/products/:productId", async (req, res) => {
  try {
    const { productId } = req.params;
    console.log(productId);

    const name = getNameFromProductId(productId);
    console.log('Formatted name:', name);

    // Query local DB for detailed specs
    const query = `SELECT * FROM phonespec WHERE name = ?`;
    const productData = await db.get(query, [name]);

    if (!productData) {
      console.log('Detailed specs not found, using basic info');
      // Get basic info from brand table
      const parts = productId.split('_');
      const brand = parts[0].toLowerCase();
      const basicQuery = `SELECT * FROM ${brand} WHERE new_id = ? LIMIT 1`;
      const basicData = await db.get(basicQuery, [productId]);

      if (!basicData) {
        return res.status(404).json({ error: "Product not found" });
      }

      const device = {
        name: basicData.name,
        img: basicData.image_public_id ? cloudinary.url(basicData.image_public_id) : null,
        detailSpec: [
          {
            title: "Network",
            specifications: []
          },
          {
            title: "Launch",
            specifications: []
          },
          {
            title: "Body",
            specifications: []
          },
          {
            title: "Display",
            specifications: []
          },
          {
            title: "Platform",
            specifications: []
          },
          {
            title: "Memory",
            specifications: []
          },
          {
            title: "Main Camera",
            specifications: []
          },
          {
            title: "Selfie camera",
            specifications: []
          },
          {
            title: "Sound",
            specifications: []
          },
          {
            title: "Comms",
            specifications: []
          },
          {
            title: "Features",
            specifications: []
          },
          {
            title: "Battery",
            specifications: []
          },
          {
            title: "Misc",
            specifications: [
              { name: "Price", value: basicData.price || "" }
            ]
          }
        ]
      };

      res.json(device);
      return;
    }

    // Format like GSM Arena response
    const device = {
      name: productData.name,
      img: productData.image_public_id ? cloudinary.url(productData.image_public_id) : null,
      detailSpec: [
        {
          title: "Network",
          specifications: [
            { name: "Technology", value: productData.technology || "" },
            { name: "2G bands", value: productData["2G_bands"] || "" },
            { name: "3G bands", value: productData["3G_bands"] || "" },
            { name: "4G bands", value: productData["4G_bands"] || "" },
            { name: "5G bands", value: productData["5G_bands"] || "" },
            { name: "Speed", value: productData.speed || "" }
          ]
        },
        {
          title: "Launch",
          specifications: [
            { name: "Announced", value: productData.announced || "" },
            { name: "Status", value: productData.status || "" }
          ]
        },
        {
          title: "Body",
          specifications: [
            { name: "Dimensions", value: productData.dimensions || "" },
            { name: "Weight", value: productData.weight || "" },
            { name: "Build", value: productData.build || "" },
            { name: "SIM", value: productData.sim || "" }
          ]
        },
        {
          title: "Display",
          specifications: [
            { name: "Type", value: productData.display_type || "" },
            { name: "Size", value: productData.display_size || "" },
            { name: "Resolution", value: productData.resolution || "" }
          ]
        },
        {
          title: "Platform",
          specifications: [
            { name: "OS", value: productData.platform_os || "" },
            { name: "Chipset", value: productData.chipset || "" },
            { name: "CPU", value: productData.cpu || "" },
            { name: "GPU", value: productData.gpu || "" }
          ]
        },
        {
          title: "Memory",
          specifications: [
            { name: "Card slot", value: productData.card_slot || "" },
            { name: "Internal", value: productData.internal_storage || "" }
          ]
        },
        {
          title: "Main Camera",
          specifications: [
            { name: "Triple", value: productData.main_camera || "" },
            { name: "Features", value: productData.main_camera_features || "" },
            { name: "Video", value: productData.main_camera_video || "" }
          ]
        },
        {
          title: "Selfie camera",
          specifications: [
            { name: "Dual", value: productData.selfie_camera || "" },
            { name: "Features", value: productData.selfie_camera_features || "" },
            { name: "Video", value: productData.selfie_camera_video || "" }
          ]
        },
        {
          title: "Sound",
          specifications: [
            { name: "Loudspeaker", value: productData.loudspeaker || "" },
            { name: "3.5mm jack", value: productData["3.5mm_jack"] || "" }
          ]
        },
        {
          title: "Comms",
          specifications: [
            { name: "WLAN", value: productData.wlan || "" },
            { name: "Bluetooth", value: productData.bluetooth || "" },
            { name: "Positioning", value: productData.positioning || "" },
            { name: "NFC", value: productData.nfc || "" },
            { name: "Radio", value: productData.radio || "" },
            { name: "USB", value: productData.usb || "" }
          ]
        },
        {
          title: "Features",
          specifications: [
            { name: "Sensors", value: productData.sensors || "" }
          ]
        },
        {
          title: "Battery",
          specifications: [
            { name: "Type", value: productData.battery_type || "" },
            { name: "Charging", value: productData.charging || "" }
          ]
        },
        {
          title: "Misc",
          specifications: [
            { name: "Colors", value: productData.colors || "" },
            { name: "Models", value: productData.models || "" },
            { name: "SAR", value: productData.sar_head || "" },
            { name: "SAR EU", value: productData.sar_eu_body || "" },
            { name: "Price", value: productData.price || "" }
          ]
        }
      ]
    };

    res.json(device);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// async function initializePhonespecTable(device) {
//   try {
//     // You can call this function when you want to create or update the table
//     await 
//     createTableAndAddDataForPhonespec([device]); // Wrap the 'device' in an array for consistency with your existing code
//     console.log("Table created and data inserted into the database for phonespec.");
//   } catch (error) {
//     console.error("Error:", error);
//   }
// }











// app.get("/new", async (req, res) => {
//   const searchTerm = 'apple iphone 14'; // Replace with the desired term
// try {
//   // const { productId } = req.params; // Extract the productId from the request parameters.
//   //     console.log(productId)
//   const device = await gsmarena.catalog.getDevice('apple_iphone_13_pro_max-11089');
//   console.log(device);
// } catch (error) {
//   console.error('Error:', error);
// }
// });




app.get("/", async (req, res) => {
  try {
    // Combine data from all brand tables to show products on home page
    const brands = ['apple', 'samsung', 'xiaomi', 'oneplus', 'google', 'motorola'];
    let allProducts = [];

    for (const brand of brands) {
      const query = `SELECT id, name, image_public_id, description, new_id, price, '${brand}' as brand FROM ${brand}`;
      const products = await db.all(query);

      const formattedProducts = products.map((product) => ({
        id: product.id,
        name: product.name,
        img: product.image_public_id ? cloudinary.url(product.image_public_id) : null,
        description: product.description,
        new_id: product.new_id,
        price: product.price,
        brand: product.brand
      }));

      allProducts = [...allProducts, ...formattedProducts];
    }

    console.log(`Returning ${allProducts.length} products for home page`);
    res.json(allProducts);

  } catch (error) {
    console.error('Error fetching home products:', error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


// const fetchDeviceDetails = async (id) => {
//   try {
//     const response = await axios.get(`/products/${id}`); // Adjust the URL as needed
//     return response.data;
//   } catch (error) {
//     console.error('Error fetching device details:', error);
//     throw error;
//   }
// };





// // Import the gsmarena-scraper library
// const gsmarena = require('gsmarena-scraper');

// app.get('/catalog/:brand', async (req, res) => {
//   const { brand } = req.params;
//   try {
//     // Fetch mobile phones for the specified brand using the gsmarena.catalog library
//     const devices = await gsmarena.catalog.getBrand(brand);

//     // Check if the result is empty or null
//     if (!devices || devices.length === 0) {
//       res.status(404).json({ error: 'No data found for the specified brand' });
//     } else {
//       res.json(devices);
//     }
//   } catch (error) {
//     console.error('Error:', error);
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// });

// app.listen(port, () => {
//   console.log(`Server is running on port ${port}`);
// });


// Define an API route to get a list of all mobile phone brands
// app.get('/catelog', async (req, res) => {
//   try {
//     // Fetch all mobile phone brands using the gsmarena.catalog library
//     const brands = await gsmarena.catalog.getBrands();
//     res.json(brands);
//   } catch (error) {
//     console.error('Error:', error);
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// });
