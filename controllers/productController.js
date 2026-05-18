const Product = require('../models/products');

// CREATE
exports.createProduct = async (req, res) => {
  try {
    const body = req.body;

    // If it's an array, perform bulk insert
    if (Array.isArray(body)) {
      const inserted = await Product.insertMany(body);
      res.status(201).json({ message: "Bulk insert successful", data: inserted });
    } else {
      // Single product insert
      const product = await Product.create(body);
      res.status(201).json({ message: "Single product inserted", data: product });
    }

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// READ
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: ' Product deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.searchProducts = async (req, res) => {
  try {
    const { minPrice, maxPrice, category, tag, name } = req.query;

    let query = {};

    // Price filtering
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    // Category filter
    if (category) {
      query.category = category;
    }

    // Tag filter (checks if the tag exists in array)
    if (tag) {
      query.tags = tag;
    }

    // Name filter using regex (search by starting letter or word)
    if (name) {
      query.name = { $regex: name, $options: 'i' }; // case-insensitive
    }

    const products = await Product.find(query);
    res.json(products);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 1. Total quantity (stock) of all products
exports.getTotalStock = async (req, res) => {
  try {
    const result = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalQuantity: { $sum: "$quantity" }
        }
      }
    ]);
    res.json({ totalQuantity: result[0]?.totalQuantity || 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. Average price per category
exports.getAveragePricePerCategory = async (req, res) => {
  try {
    const result = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          averagePrice: { $avg: "$price" },
          count: { $sum: 1 }
        }
      }
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. Most expensive product
exports.getMostExpensiveProduct = async (req, res) => {
  try {
    const result = await Product.aggregate([
      { $sort: { price: -1 } },
      { $limit: 1 }
    ]);
    res.json(result[0] || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPaginatedProducts = async (req, res) => {
  try {
    // Destructure and set default values
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const sortField = req.query.sort || 'createdAt';
    const sortOrder = req.query.order === 'desc' ? -1 : 1;

    // Calculate how many to skip
    const skip = (page - 1) * limit;

    const products = await Product.find()
      .sort({ [sortField]: sortOrder })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments();

    res.json({
      page,
      limit,
      totalProducts: total,
      totalPages: Math.ceil(total / limit),
      products
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.bulkInsertProducts = async (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ message: "Request body must be an array of products" });
    }

    const inserted = await Product.insertMany(req.body);
    res.status(201).json({
      message: `${inserted.length} products inserted successfully`,
      data: inserted
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
