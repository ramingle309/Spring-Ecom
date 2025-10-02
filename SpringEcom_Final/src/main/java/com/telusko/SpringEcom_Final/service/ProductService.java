package com.telusko.SpringEcom_Final.service;

import com.telusko.SpringEcom_Final.model.product;
import com.telusko.SpringEcom_Final.repo.ProductRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class ProductService {
    @Autowired
    private ProductRepo productRepo;

    public product addorUpdateProduct(product product, MultipartFile image) throws IOException {
        product.setImageName(image.getOriginalFilename());
        product.setImageType(image.getContentType());
        product.setImageData(image.getBytes());

        return productRepo.save(product);
    }

    public List<product> getAllProducts() {
        return productRepo.findAll();
    }
    public product getProductById(int id) {
//        return productRepo.findById(id).orElse(null);
        return productRepo.findById(id).get();

    }

    public void deleteProductbyId(int id) {
        productRepo.deleteById(id);
    }

    public List<product> searchProducts(String keyword) {
        return productRepo.searchProduct(keyword);
    }

//    public product updateProduct(product product, MultipartFile imageFile) throws IOException {
//        product.setImageName(imageFile.getOriginalFilename());
//        product.setImageType(imageFile.getContentType());
//        product.setImageData(imageFile.getBytes());
//        return productRepo.save(product);
//    }
}