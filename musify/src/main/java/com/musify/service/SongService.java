package com.musify.service;

import com.musify.document.Song;
import com.musify.dto.SongListResponse;
import com.musify.dto.SongRequest;

import java.io.IOException;

public interface SongService {

    public Song addSong(SongRequest request) throws IOException;

    public SongListResponse getAllSongs();

    public Boolean removeSong(String id);
}
