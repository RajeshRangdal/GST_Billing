package com.fullstack.service;

import com.fullstack.dto.LogInRequest;
import com.fullstack.dto.LogInResponse;
import com.fullstack.dto.UserRequest;
import com.fullstack.dto.UserResponse;
import org.springframework.security.core.userdetails.UserDetailsService;

public interface UserInfoService extends UserDetailsService {

	UserResponse registerUser(UserRequest request);

	LogInResponse validateUser(LogInRequest request);
}
