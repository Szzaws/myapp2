// قاعدة بيانات المنتجات (يمكنك البدء ببعض الأمثلة أو تركها فارغة)
let products = JSON.parse(localStorage.getItem('milo_inventory')) || [];
let cart = [];

// تبديل الصفحات
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(pageId + '-page').classList.add('active');
    document.getElementById('btn-' + (pageId === 'pos' ? 'pos' : 'inv')).classList.add('active');
    if(pageId === 'pos') renderPOSProducts(); else renderInventoryTable();
}

// إدارة النافذة المنبثقة
function toggleModal(show) {
    document.getElementById('productModal').style.display = show ? 'flex' : 'none';
    if(show) document.getElementById('newBarCode').focus();
}

// حفظ منتج جديد
function saveProduct() {
    const code = document.getElementById('newBarCode').value;
    const name = document.getElementById('newName').value;
    const price = parseFloat(document.getElementById('newPrice').value);
    const date = document.getElementById('newDate').value;

    if(code && name && price) {
        products.push({ id: Date.now(), barcode: code, name: name, price: price, date: date });
        localStorage.setItem('milo_inventory', JSON.stringify(products));
        alert("تمت إضافة المنتج للمخزون بنجاح");
        toggleModal(false);
        renderInventoryTable();
        // مسح الحقول بعد الحفظ
        document.querySelectorAll('.form-grid input').forEach(i => i.value = '');
    } else {
        alert("يرجى إكمال كافة الحقول");
    }
}

// عرض المخزون في الجدول
function renderInventoryTable() {
    const tbody = document.getElementById('inventoryTableBody');
    tbody.innerHTML = products.map(p => `
        <tr>
            <td><code>${p.barcode}</code></td>
            <td>${p.name}</td>
            <td>${p.price.toFixed(2)} ر.س</td>
            <td>${p.date}</td>
            <td><button onclick="deleteProduct(${p.id})" style="color:red; border:none; background:none; cursor:pointer;"><i class="ri-delete-bin-line"></i></button></td>
        </tr>
    `).join('');
}

// عرض المنتجات في واجهة البيع
function renderPOSProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.map(p => `
        <div class="product-card" onclick="addToCart(${p.id})">
            <h4>${p.name}</h4>
            <div class="price">${p.price.toFixed(2)} ر.س</div>
        </div>
    `).join('');
}

// حذف منتج
function deleteProduct(id) {
    if(confirm("هل أنت متأكد من حذف هذا المنتج؟")) {
        products = products.filter(p => p.id !== id);
        localStorage.setItem('milo_inventory', JSON.stringify(products));
        renderInventoryTable();
    }
}

// عند تشغيل البرنامج
window.onload = () => {
    showPage('pos');
    // دعم قارئ الباركود في صفحة البيع
    document.getElementById('barcodeScanner').addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            const code = e.target.value.trim();
            const product = products.find(p => p.barcode === code);
            if(product) addToCart(product.id);
            e.target.value = '';
        }
    });
};

// وظائف السلة والدفع تظل كما هي في الأكواد السابقة...