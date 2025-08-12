package com.fullstack.service;

import com.fullstack.dto.AllTotalAmounts;
import com.fullstack.dto.GSTBillDTO;
import com.fullstack.model.GSTBill;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Date;
import java.util.List;

public interface GSTBillService {

	GSTBill generateNewBill(GSTBillDTO dto);

	GSTBill getBillById(String invoiceId);

	List<GSTBill> getAllBills();

	void deleteBillById(String invoiceId);

	String sendInvoiceToEmail(String invoiceId, MultipartFile file) throws IOException;

	List<GSTBill> sortBills(String value);

	List<GSTBill> searchByAnyInput(String input);

	AllTotalAmounts getAllTotalAmounts();

	GSTBill updateBillByID(String invoiceId, GSTBillDTO gstBillDTO);

	List<GSTBill> filterBillsByDates(Date fromDate, Date toDate);
}