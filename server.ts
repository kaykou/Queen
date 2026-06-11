import express from "express";
import path from "path";
import fs from "fs";
import multer from "multer";
import { put } from "@vercel/blob";
import { createServer as createViteServer } from "vite";

const upload = multer({ storage: multer.memoryStorage() });

const DATA_FILE = path.join(process.cwd(), "products.json");

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  imageUrl: string;
  sizes: string[];
  colors: string[];
  isNew?: boolean;
  isPopular?: boolean;
}

const defaultProducts: Product[] = [
  {
    id: "1",
    name: "Robe en Soie Émeraude",
    price: 189,
    description: "Une robe longue élégante en soie, parfaite pour les soirées chics. Douceur et fluidité garanties.",
    category: "Robes",
    imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop",
    sizes: ["S", "M", "L"],
    colors: ["Émeraude", "Noir"],
    isNew: true,
  },
  {
    id: "2",
    name: "Veste Tailleur Classique",
    price: 245,
    description: "Veste structurée coupe droite avec boutons dorés. Un indispensable du vestiaire féminin.",
    category: "Vestes",
    imageUrl: "https://images.unsplash.com/photo-1591369822096-114cb1725c46?w=800&auto=format&fit=crop",
    sizes: ["M", "L", "XL"],
    colors: ["Noir", "Beige"],
    isPopular: true,
  },
  {
    id: "3",
    name: "Trench-Coat Beige",
    price: 195,
    description: "Le trench indémodable, coupe ajustée, ceinture à la taille. Idéal pour la mi-saison.",
    category: "Manteaux",
    imageUrl: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800&auto=format&fit=crop",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Beige"],
  },
  {
    id: "4",
    name: "Blouse Fluide Blanche",
    price: 85,
    description: "Blouse légère et féminine avec détails en dentelle. Parfaite sous un tailleur ou sur un jean.",
    category: "Hauts",
    imageUrl: "https://images.unsplash.com/photo-1564222256577-45e728f2c611?w=800&auto=format&fit=crop",
    sizes: ["S", "M", "L"],
    colors: ["Blanc", "Rose poudré"],
    isNew: true,
  },
  {
    id: "5",
    name: "Sac à Main Signature",
    price: 320,
    description: "Sac à main en cuir italien véritable, finitions texturées, design minimaliste et chic.",
    category: "Accessoires",
    imageUrl: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&auto=format&fit=crop",
    sizes: ["Unique"],
    colors: ["Noir", "Cognac"],
    isPopular: true,
  },
  {
    id: "6",
    name: "Pantalon Palazzo Noir",
    price: 110,
    description: "Pantalon taille haute, jambe large, tissu fluide ultra confortable.",
    category: "Pantalons",
    imageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&auto=format&fit=crop",
    sizes: ["S", "M", "L"],
    colors: ["Noir"],
  }
];

// Initialize database
function loadProducts(): Product[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(data) as Product[];
    }
  } catch (err) {
    console.error("Error reading DB", err);
  }
  saveProducts(defaultProducts);
  return defaultProducts;
}

function saveProducts(products: Product[]) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2));
  } catch (err) {
    console.error("Error writing DB", err);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/products", (req, res) => {
    const products = loadProducts();
    res.json(products);
  });

  app.get("/api/products/:id", (req, res) => {
    const products = loadProducts();
    const product = products.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Produit non trouvé" });
    }
    res.json(product);
  });

  // Admin Login
  app.post("/api/admin/login", (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "admin123") {
      res.json({ token: "fake-jwt-token-for-demo" });
    } else {
      res.status(401).json({ error: "Identifiants invalides" });
    }
  });

  // Admin Routes (Simple protection checking for token)
  app.post("/api/products", (req, res) => {
    if (req.headers.authorization !== "Bearer fake-jwt-token-for-demo") {
      return res.status(401).json({ error: "Non autorisé" });
    }
    const products = loadProducts();
    const newProduct: Product = {
      ...req.body,
      id: Date.now().toString()
    };
    products.push(newProduct);
    saveProducts(products);
    res.status(201).json(newProduct);
  });

  app.put("/api/products/:id", (req, res) => {
    if (req.headers.authorization !== "Bearer fake-jwt-token-for-demo") {
      return res.status(401).json({ error: "Non autorisé" });
    }
    const products = loadProducts();
    const index = products.findIndex(p => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: "Produit non trouvé" });
    }
    products[index] = { ...products[index], ...req.body, id: req.params.id };
    saveProducts(products);
    res.json(products[index]);
  });

  app.delete("/api/products/:id", (req, res) => {
    if (req.headers.authorization !== "Bearer fake-jwt-token-for-demo") {
      return res.status(401).json({ error: "Non autorisé" });
    }
    let products = loadProducts();
    products = products.filter(p => p.id !== req.params.id);
    saveProducts(products);
    res.json({ success: true });
  });

  app.post("/api/upload", upload.single("file"), async (req, res): Promise<any> => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "Aucun fichier fourni" });
      }
      
      const token = process.env.BLOB_READ_WRITE_TOKEN;
      if (!token) {
        return res.status(500).json({ error: "BLOB_READ_WRITE_TOKEN non configuré" });
      }

      const originalName = req.file.originalname;
      const blob = await put(originalName, req.file.buffer, {
        access: "public",
        token: token,
      });

      res.json({ url: blob.url });
    } catch (err: any) {
      console.error("Vercel Blob Upload Error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
