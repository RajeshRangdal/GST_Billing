package com.fullstack.dto;

import jakarta.validation.constraints.NotBlank;

public record LogInRequest(

		@NotBlank(message = "Please enter valid user name")
		String userName,

		@NotBlank(message = "Please enter valid password")
		String password
) {
}
