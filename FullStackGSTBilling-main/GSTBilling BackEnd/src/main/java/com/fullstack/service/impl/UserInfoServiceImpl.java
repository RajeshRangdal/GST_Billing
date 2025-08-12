package com.fullstack.service.impl;

import com.fullstack.dao.UserInfoDao;
import com.fullstack.dto.LogInRequest;
import com.fullstack.dto.LogInResponse;
import com.fullstack.dto.UserRequest;
import com.fullstack.dto.UserResponse;
import com.fullstack.model.UserInfo;
import com.fullstack.service.UserInfoService;
import com.fullstack.util.JWTUtil;
import com.fullstack.util.Mapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.Set;

@Slf4j
@Service
public class UserInfoServiceImpl implements UserInfoService {

	private final UserInfoDao userInfoDao;
	private final PasswordEncoder encoder;
	private final AuthenticationManager manager;
	private final JWTUtil jwtUtil;

	public UserInfoServiceImpl(@Lazy UserInfoDao userInfoDao, @Lazy PasswordEncoder encoder,
	                           @Lazy AuthenticationManager manager, @Lazy JWTUtil jwtUtil) {
		this.userInfoDao = userInfoDao;
		this.encoder = encoder;
		this.manager = manager;
		this.jwtUtil = jwtUtil;
	}

	@Override
	@Transactional(rollbackFor = RuntimeException.class)
	public UserResponse registerUser(UserRequest request) {
		userInfoDao.checkUser(request.userName(), request.email());

		UserInfo info = Mapper.map(request, UserInfo.class);
		log.debug("User details: {}", info);
		info.setPassword(encoder.encode(request.password()));
		info = userInfoDao.saveUser(info);

		return Mapper.map(info, UserResponse.class);
	}

	@Override
	public LogInResponse validateUser(LogInRequest request) {
		manager.authenticate(new UsernamePasswordAuthenticationToken(request.userName(), request.password()));

		UserInfo info = userInfoDao.getUser(request.userName());
		UserResponse user = Mapper.map(info, UserResponse.class);
		log.debug("User '{}' found.. UserDetails: {}", user.userName(), user);
		String token = jwtUtil.generateToken(user);

		return new LogInResponse(token, user);
	}

	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		UserInfo info = userInfoDao.getUser(username);
		Set<GrantedAuthority> authorities = Collections.singleton(new SimpleGrantedAuthority("ADMIN"));
		return new User(info.getUserName(), info.getPassword(), authorities);
	}
}
