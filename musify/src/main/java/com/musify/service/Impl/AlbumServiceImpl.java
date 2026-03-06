package com.musify.service.Impl;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.musify.document.Album;
import com.musify.dto.AlbumListResponse;
import com.musify.dto.AlbumRequest;
import com.musify.repository.AlbumRepository;
import com.musify.service.AlbumService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AlbumServiceImpl implements AlbumService {

    private final AlbumRepository albumRepository;
    private final Cloudinary cloudinary;

    @Override
    public Album addAlbum(AlbumRequest request) throws IOException {
        Map<String, Object> imageUploadResult = cloudinary.uploader().upload(request.getImageFile().getBytes(), ObjectUtils.asMap("resource_type", "image"));

        Album newAlbum = Album.builder()
                .name(request.getName())
                .desc(request.getDesc())
                .bgColor(request.getBgColor())
                .imageUrl(imageUploadResult.get("secure_url").toString())
                .build();
        return albumRepository.save(newAlbum);
    }

    @Override
    public AlbumListResponse getAllAlbums() {
        return new AlbumListResponse(true, albumRepository.findAll());
    }

    @Override
    public Boolean removeAlbum(String id) {
        Album existingAlbum = albumRepository.findById(id)
                .orElseThrow(
                        () -> new RuntimeException("Album not found")
                );
        albumRepository.delete(existingAlbum);
        return true;
    }
}
