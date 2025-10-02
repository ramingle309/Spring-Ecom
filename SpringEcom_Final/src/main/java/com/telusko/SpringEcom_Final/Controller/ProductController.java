package com.telusko.SpringEcom_Final.Controller;

import com.telusko.SpringEcom_Final.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import com.telusko.SpringEcom_Final.model.product;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class ProductController {
    @Autowired
    private ProductService productService;
    @GetMapping("/products")
    public ResponseEntity<List<product>> getProducts(){
        return new ResponseEntity<>(productService.getAllProducts(), HttpStatus.OK);
    }

    @GetMapping("/product/{id}")
    public ResponseEntity<product> getProductById(@PathVariable int id){
        product product=productService.getProductById(id);
        if (product!=null){
            return new ResponseEntity<>(product,HttpStatus.OK);
        }else
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

//    @PostMapping("/product")
//    public ResponseEntity<?> addProduct(@RequestPart product product @RequestPart MultipartFile image){
//
//    }

//    @PostMapping("/product")
//    public ResponseEntity<?> addProduct(@RequestPart product product, @RequestPart MultipartFile image) throws IOException {
//        product savedProduct = productService.addProduct(product, image);
//            return new ResponseEntity<>(savedProduct, HttpStatus.CREATED);
//    }

    @PostMapping("/product")
    public ResponseEntity<?> addProduct(@RequestPart("product") product product, @RequestPart("imageFile") MultipartFile imageFile) {
        product savedProduct = null;
        try {
            savedProduct = productService.addorUpdateProduct(product, imageFile);
            return new ResponseEntity<>(savedProduct, HttpStatus.CREATED);
        } catch (IOException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }

    }

    @GetMapping("product/{productId}/image")
    public ResponseEntity<byte[] > getImageByProduct(@PathVariable int productId){
        product product=productService.getProductById(productId);
        return new ResponseEntity<>(product.getImageData(),HttpStatus.OK);
    }

    @PutMapping("/product/{id}")
    public ResponseEntity<String> updateProduct(@PathVariable int id,@RequestPart("product") product product, @RequestPart("imageFile") MultipartFile imageFile){
        product updatedProduct=null;
        try {
            updatedProduct=productService.addorUpdateProduct(product,imageFile);
            return new ResponseEntity<>("updated",HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(),HttpStatus.NOT_MODIFIED);
        }
    }

    @DeleteMapping("/product/{id}")
    public ResponseEntity<String> deleteProduct(@PathVariable int id){
        product delete=productService.getProductById(id);
        if (delete!=null){
            productService.deleteProductbyId(id);
            return new ResponseEntity<>("deleted",HttpStatus.FOUND);
        }
        return new ResponseEntity<>("not found and can not delteed",HttpStatus.NOT_FOUND);
    }

    @GetMapping("/products/search")
    public ResponseEntity<List<product>> seaarchbykeyword(@RequestParam  String keyword){
        List<product> list=productService.searchProducts(keyword);
        System.out.println("ssearch by "+keyword);
        return new ResponseEntity<>(list,HttpStatus.OK);
    }




}
