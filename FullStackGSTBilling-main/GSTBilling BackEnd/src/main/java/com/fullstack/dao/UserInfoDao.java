package com.fullstack.dao;

import com.fullstack.model.UserInfo;

public interface UserInfoDao {

	void checkUser(String userName, String email);

	UserInfo saveUser(UserInfo userInfo);

	UserInfo getUser(String user);
}
