import slugify from "slugify";
import Product from "../models/productModel.js";
import fs from "fs";
export const addProductController = async (req, res) => {
  try {
    const { name, price, category } = req.fields;
    const { photo } = req.files;
    const product = new Product({
      name,
      slug: slugify(name),
      price,
      category,
    });
    if (photo) {
      product.photo.data = fs.readFileSync(photo.path);
      product.photo.contentType = photo.type;
    }
    await product.save();
    res.status(200).send({
      success: true,
      message: "Product Added Successfully",
      product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Failed to Add Product",
      error: error.message,
    });
  }
};

export const updateProductController = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, category } = req.fields;
    const { photo } = req.files;
    const product = await Product.findByIdAndUpdate(id, {
      name,
      slug: slugify(name),
      price,
      category,
    });
    if (photo) {
      product.photo.data = fs.readFileSync(photo.path);
      product.photo.contentType = photo.type;
    }
    await product.save();
    res.status(200).send({
      success: true,
      message: "Product Updated Successfully",
      product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Failed to Add Product",
      error: error.message,
    });
  }
};

export const getAllProductsController = async (req, res) => {
  try {
    const products = await Product.find({}).select("-photo");
    res.status(200).send({
      success: true,
      message: "Successfully Fetched All Products",
      totalCount: products.length,
      products,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Failed to Get Products",
      error: error.message,
    });
  }
};

export const getProductPhotoController = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).select("photo");
    if (product?.photo?.data) {
      res.set("Content-Type", product.photo.contentType);
    }
    res.status(200).send(product.photo.data);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Failed to Get Products",
      error: error.message,
    });
  }
};

export const deleteProductController = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id).select("-photo");
    res.status(200).send({
      success: true,
      message: "Product Deleted Successfully",
      product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Failed to Delete Product",
      error: error.message,
    });
  }
};

export const getSingleProductController = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).select("-photo");
    res.status(200).send({
      success: true,
      message: "Product Fetched Successfully",
      product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Failed to Delete Product",
      error: error.message,
    });
  }
};
