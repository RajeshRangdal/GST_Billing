package com.fullstack.dao.impl;

import com.fullstack.dao.UserInfoDao;
import com.fullstack.exception.DuplicateUserException;
import com.fullstack.exception.NotFoundException;
import com.fullstack.model.UserInfo;
import com.fullstack.repository.UserInfoRepository;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Component;

@Component
public class UserInfoDaoImpl implements UserInfoDao {

	private final UserInfoRepository userInfoRepository;

	public UserInfoDaoImpl(@Lazy UserInfoRepository userInfoRepository) {
		this.userInfoRepository = userInfoRepository;
	}

	@Override
	public void checkUser(String userName, String email) {
		var user = userInfoRepository.findByUserNameAndEmail(userName, email);

		if (user.isPresent())
			throw new DuplicateUserException("Username or Email already exists!!!! Please use different combinations");
	}

	@Override
	public UserInfo saveUser(UserInfo userInfo) {
		return userInfoRepository.save(userInfo);
	}

	@Override
	public UserInfo getUser(String user) {
		return userInfoRepository.findByUserNameOrEmail(user).orElseThrow(() ->
				new NotFoundException(String.format("User `%s` not found in DB !!!", user)));
	}
}
