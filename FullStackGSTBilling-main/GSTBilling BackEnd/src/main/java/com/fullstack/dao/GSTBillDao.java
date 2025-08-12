package com.fullstack.dao;

import com.fullstack.model.GSTBill;

import java.util.Date;
import java.util.List;

public interface GSTBillDao {

	GSTBill generateNewBill(GSTBill gstBill);

	GSTBill getBillById(String invoiceId);

	List<GSTBill> getAllBills();

	void deleteBillById(String invoiceId);

	List<GSTBill> filterBillsByDate(Date fromDate, Date toDate);
}