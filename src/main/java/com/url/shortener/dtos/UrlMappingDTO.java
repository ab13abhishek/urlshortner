package com.url.shortener.dtos;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class UrlMappingDTO {
	private Long id;
	private String originalUrl, shortUrl, username;
	private int clickCount;
	private LocalDateTime createdDate;
}
