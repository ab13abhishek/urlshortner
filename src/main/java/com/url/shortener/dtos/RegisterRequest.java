package com.url.shortener.dtos;

import java.util.Set;

import lombok.Data;

@Data
public class RegisterRequest {
	
	private String username, email, password;
	private Set<String> role;

}
