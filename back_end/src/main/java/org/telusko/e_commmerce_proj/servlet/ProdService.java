package org.telusko.e_commmerce_proj.servlet;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.multipart.MultipartFile;
import org.telusko.e_commmerce_proj.DTOs.request.CreateProdDTO;
import org.telusko.e_commmerce_proj.DTOs.request.UpdateReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.ResponseProdDTO;
import org.telusko.e_commmerce_proj.model.Products;
import org.telusko.e_commmerce_proj.repository.Store;
import org.telusko.e_commmerce_proj.mappers.ProductMapper;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@org.springframework.stereotype.Service
public class ProdService {

    @Autowired
    private Store repository;

    @Autowired
    private ProductMapper productMapper;

    public ResponseProdDTO save(CreateProdDTO dto, MultipartFile img) {
        Products p = productMapper.toEntity(dto);

        try {
            p.setImage(img.getBytes());
            p.setImageName(img.getOriginalFilename());
            p.setImageType(img.getContentType());
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        Products ans= repository.save(p);
        ResponseProdDTO response = productMapper.toResponseDTO(ans);

        return response;
    }

    public Products getProduct(int id) {
        Optional<Products> p=repository.findById(id);
        return p.orElse(null);
    }

    public List<Products> getAll() {
        return repository.findAll();
    }

    public boolean existById(int id) {
        if(repository.existsById(id))
            return true;
        else
            return false;
    }

    public void deleteById(int id) {
        repository.deleteById(id);
    }

    public ResponseProdDTO saveUpdated(UpdateReqDTO dto, MultipartFile img,int id) {
        Products p=repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        productMapper.updateEntity(dto,p);
        if (img != null && !img.isEmpty()) {
            try {
                p.setImage(img.getBytes());
                p.setImageName(img.getOriginalFilename());
                p.setImageType(img.getContentType());
            } catch (IOException e) {
                throw new RuntimeException("Failed to update product image", e);
            }
        }
        Products ans= repository.save(p);
        ResponseProdDTO response = productMapper.toResponseDTO(ans);

        return response;
    }


    public List<ResponseProdDTO> searchProducts(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return getAll().stream().map(productMapper::toResponseDTO).toList();
        }

        // Append wildcards for fuzzy word matching (e.g., 'head*' matches 'headphones')
        String formattedKeyword = "+" + keyword.trim() + "*";
        List<Products> results = repository.searchProductsFullText(formattedKeyword);

        return results.stream()
                .map(productMapper::toResponseDTO)
                .toList();
    }
}
