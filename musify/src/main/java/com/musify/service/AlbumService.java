package com.musify.service;

import com.musify.document.Album;
import com.musify.dto.AlbumListResponse;
import com.musify.dto.AlbumRequest;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface AlbumService {
    public Album addAlbum(AlbumRequest request) throws IOException;
    public AlbumListResponse getAllAlbums();

    public Boolean removeAlbum(String id);
}
