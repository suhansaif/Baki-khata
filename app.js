// ডাটাবেজ খালি থাকলে নতুন একটা লিস্ট তৈরি করবে
if (!localStorage.getItem('khataDB')) {
    localStorage.setItem('khataDB', JSON.stringify([]));
}

// হিসাব যোগ করার ফাংশন
function addHisaab(type) {
    let name = document.getElementById('custName').value;
    let phone = document.getElementById('custPhone').value;
    let amount = parseFloat(document.getElementById('amount').value);

    if (!name || !phone || !amount) {
        alert("দয়া করে সব ঘর পূরণ করুন!");
        return;
    }

    let db = JSON.parse(localStorage.getItem('khataDB'));
    
    // কাস্টমার আগে থেকেই আছে কিনা চেক করা
    let customer = db.find(c => c.phone === phone);

    if (!customer) {
        // নতুন কাস্টমার হলে
        customer = { name: name, phone: phone, totalBaki: 0, history: [] };
        db.push(customer);
    }

    let date = new Date().toLocaleDateString('bn-BD');

    if (type === 'baki') {
        customer.totalBaki += amount;
        customer.history.push(`${date} তারিখে বাকি: ${amount} টাকা`);
        alert(`${name} এর অ্যাকাউন্টে ${amount} টাকা বাকি যোগ হয়েছে।`);
    } else {
        customer.totalBaki -= amount;
        customer.history.push(`${date} তারিখে জমা: ${amount} টাকা`);
        alert(`${name} এর কাছ থেকে ${amount} টাকা জমা নেওয়া হয়েছে।`);
    }

    // ডেটা আপডেট করে সেভ করা
    localStorage.setItem('khataDB', JSON.stringify(db));

    // ফর্ম খালি করা
    document.getElementById('custName').value = '';
    document.getElementById('custPhone').value = '';
    document.getElementById('amount').value = '';

    // কাস্টমার লিস্ট লাইভ আপডেট করার জন্য
    if (document.getElementById('allCustomersList').style.display === 'block') {
        showAllCustomers();
    }
}

// কাস্টমার সার্চ করার ফাংশন
function searchCustomer() {
    let searchInput = document.getElementById('searchInput').value;
    let db = JSON.parse(localStorage.getItem('khataDB'));
    
    let customer = db.find(c => c.name.includes(searchInput) || c.phone.includes(searchInput));
    let resultArea = document.getElementById('searchResult');

    if (customer) {
        resultArea.style.display = 'block';
        resultArea.innerHTML = `
            <strong>নাম:</strong> ${customer.name} <br>
            <strong>মোবাইল:</strong> ${customer.phone} <br>
            <strong style="color: red;">মোট বাকি: ${customer.totalBaki} টাকা</strong> <br>
            <hr>
            <strong>রেকড়:</strong> <br>
            ${customer.history.join('<br>')}
        `;
    } else {
        resultArea.style.display = 'block';
        resultArea.innerHTML = `<span style="color: red;">কোনো কাস্টমার পাওয়া যায়নি!</span>`;
    }
}

// সব কাস্টমারের লিস্ট একসাথে দেখানোর ফাংশন (নতুন যুক্ত হলো)
function showAllCustomers() {
    let db = JSON.parse(localStorage.getItem('khataDB')) || [];
    let listArea = document.getElementById('allCustomersList');

    if (db.length === 0) {
        listArea.style.display = 'block';
        listArea.innerHTML = `<span style="color: red;">এখনো কোনো কাস্টমারের হিসাব এন্ট্রি করা হয়নি!</span>`;
        return;
    }

    listArea.style.display = 'block';
    
    let listHTML = `<table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                        <tr style="background-color: #f2f2f2; text-align: left;">
                            <th style="padding: 8px; border: 1px solid #ddd;">নাম</th>
                            <th style="padding: 8px; border: 1px solid #ddd;">মোবাইল</th>
                            <th style="padding: 8px; border: 1px solid #ddd;">মোট বাকি</th>
                        </tr>`;

    db.forEach(customer => {
        listHTML += `<tr>
                        <td style="padding: 8px; border: 1px solid #ddd;">${customer.name}</td>
                        <td style="padding: 8px; border: 1px solid #ddd;">${customer.phone}</td>
                        <td style="padding: 8px; border: 1px solid #ddd; color: red; font-weight: bold;">${customer.totalBaki} টাকা</td>
                     </tr>`;
    });

    listHTML += `</table>`;
    listArea.innerHTML = listHTML;
}